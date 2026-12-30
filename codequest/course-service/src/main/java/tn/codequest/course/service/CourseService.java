package tn.codequest.course.service;

import jakarta.persistence.EntityManager;
import tn.codequest.course.model.Course;
import tn.codequest.course.model.Exercise;
import tn.codequest.course.model.Lesson;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class CourseService {
    private static final String JAVA_TITLE = "Programmation Orientée Objet en Java";
    private static final String JAVA_DESCRIPTION =
            "Parcours complet Java : des premiers programmes jusqu'aux classes, objets et collections.";
    private static final Pattern DIGITS = Pattern.compile("(\\d+)");

    /** Code de départ par défaut de la page d'exercice (identique pour tous les exercices). */
    private static final String DEFAULT_STARTER_CODE = "public class Main {\n"
            + "  public static void main(String[] args) {\n"
            + "    // Write code below \uD83D\uDC96\n"
            + "    \n"
            + "    \n"
            + "  }\n"
            + "}";

    public List<Course> findAll() {
        return JpaUtil.read(em ->
                em.createQuery("SELECT c FROM Course c ORDER BY c.id", Course.class).getResultList());
    }

    public Course findById(Long id) {
        Course course = JpaUtil.read(em -> em.find(Course.class, id));
        if (course == null) {
            throw new NoSuchElementException("Cours introuvable : " + id);
        }
        return course;
    }

    public Course create(String title, String language, String description, Boolean available, Integer xpReward) {
        if (title == null || title.isBlank() || language == null || language.isBlank()) {
            throw new IllegalArgumentException("title et language sont obligatoires");
        }
        boolean isAvailable = available != null ? available : true;
        int xp = xpReward != null && xpReward > 0 ? xpReward : 100;
        return JpaUtil.inTx(em -> {
            Course course = new Course(title.trim(), language.trim(), description, isAvailable, xp);
            em.persist(course);
            return course;
        });
    }

    public Course update(Long id, String title, String language, String description, Boolean available, Integer xpReward) {
        return JpaUtil.inTx(em -> {
            Course course = em.find(Course.class, id);
            if (course == null) {
                throw new NoSuchElementException("Cours introuvable : " + id);
            }
            course.update(title, language, description, available, xpReward);
            return course;
        });
    }

    public void delete(Long id) {
        JpaUtil.inTx(em -> {
            Course course = em.find(Course.class, id);
            if (course == null) {
                throw new NoSuchElementException("Cours introuvable : " + id);
            }
            em.remove(course);
            return null;
        });
    }

    /**
     * Persiste (ou synchronise) le cours Java statique et ses chapitres/exercices dans course_db.
     * Idempotent : peut être appelé à chaque démarrage du service.
     */
    public void seed() {
        JpaUtil.inTx(em -> {
            Course javaCourse = em.createQuery(
                            "SELECT c FROM Course c WHERE LOWER(c.language) = 'java' ORDER BY c.id",
                            Course.class)
                    .setMaxResults(1)
                    .getResultStream()
                    .findFirst()
                    .orElse(null);

            boolean fresh = javaCourse == null;
            if (fresh) {
                javaCourse = new Course(JAVA_TITLE, "Java", JAVA_DESCRIPTION, true, 150);
                em.persist(javaCourse);
                em.persist(new Course("Python pour débutants", "Python", "Bientôt disponible.", false, 100));
                em.persist(new Course("JavaScript Moderne", "JavaScript", "Bientôt disponible.", false, 100));
                em.persist(new Course("Algorithmique en C++", "C++", "Bientôt disponible.", false, 100));
            } else {
                javaCourse.update(JAVA_TITLE, "Java", JAVA_DESCRIPTION, true, 150);
            }

            syncJavaChapters(em, javaCourse);
            return null;
        });
    }

    private void syncJavaChapters(EntityManager em, Course javaCourse) {
        List<Lesson> existingLessons = em.createQuery(
                        "SELECT l FROM Lesson l WHERE l.courseId = :cid ORDER BY l.position, l.id",
                        Lesson.class)
                .setParameter("cid", javaCourse.getId())
                .getResultList();

        // Migration des anciennes leçons génériques (sans slug) vers les chapitres du cours statique.
        for (Lesson legacy : existingLessons) {
            if (legacy.getSlug() != null) continue;
            em.createQuery("DELETE FROM Exercise e WHERE e.lessonId = :lid")
                    .setParameter("lid", legacy.getId())
                    .executeUpdate();
            em.remove(legacy);
        }

        Map<String, Lesson> bySlug = new HashMap<>();
        for (Lesson lesson : existingLessons) {
            if (lesson.getSlug() != null) {
                bySlug.putIfAbsent(lesson.getSlug(), lesson);
            }
        }

        Set<String> usedSlugs = new HashSet<>();
        int position = 1;
        for (JavaCourseData.Chapter chapter : JavaCourseData.CHAPTERS) {
            Lesson lesson = bySlug.get(chapter.id());
            if (lesson == null) {
                lesson = new Lesson(
                        javaCourse.getId(),
                        chapter.id(),
                        chapter.num(),
                        chapter.title(),
                        chapter.club(),
                        chapter.kind(),
                        chapter.desktopHeight(),
                        chapter.mobileHeight(),
                        chapter.description(),
                        position);
                em.persist(lesson);
            } else {
                lesson.update(
                        chapter.id(),
                        chapter.num(),
                        chapter.title(),
                        chapter.club(),
                        chapter.kind(),
                        chapter.desktopHeight(),
                        chapter.mobileHeight(),
                        chapter.description(),
                        position);
            }
            syncRows(em, lesson, chapter.id(), chapter.rows(), usedSlugs);
            position++;
        }
    }

    private void syncRows(EntityManager em, Lesson lesson, String chapterId,
                          List<JavaCourseData.Row> rows, Set<String> usedSlugs) {
        List<Exercise> existing = new ArrayList<>(em.createQuery(
                        "SELECT e FROM Exercise e WHERE e.lessonId = :lid ORDER BY e.position, e.id",
                        Exercise.class)
                .setParameter("lid", lesson.getId())
                .getResultList());

        for (int i = 0; i < rows.size(); i++) {
            JavaCourseData.Row row = rows.get(i);
            boolean isExercise = row.num() != null && row.num().startsWith("Exercise");
            String slug = uniqueSlug(slugFor(chapterId, row, isExercise), usedSlugs);
            // Tous les exercices (Exercise 1..42) ouvrent la page d'exercice par défaut.
            String href = isExercise ? "/java/" + slug : null;
            String question = isExercise ? "Réalisez l'exercice : " + row.name() : row.name();
            String starterCode = isExercise ? DEFAULT_STARTER_CODE : null;
            String description = isExercise
                    ? "Complétez le programme Java pour résoudre l'exercice « " + row.name() + " »."
                    : null;
            String hint = isExercise
                    ? "Complétez le code dans la méthode main(), puis cliquez sur Run pour tester votre programme."
                    : null;
            String solution = null;
            int xpReward = isExercise ? 10 : 0;

            Exercise exercise = i < existing.size() ? existing.get(i) : null;
            if (exercise == null) {
                em.persist(new Exercise(
                        lesson.getId(), slug, row.num(), row.name(), href, i,
                        question, starterCode, description, hint, solution, xpReward));
            } else {
                exercise.update(slug, row.num(), row.name(), href, i,
                        question, starterCode, description, hint, solution, xpReward);
            }
        }

        for (int i = rows.size(); i < existing.size(); i++) {
            em.remove(existing.get(i));
        }
    }

    private static String slugFor(String chapterId, JavaCourseData.Row row, boolean isExercise) {
        if (isExercise) {
            Matcher matcher = DIGITS.matcher(row.num());
            String number = matcher.find()
                    ? String.format("%02d", Integer.parseInt(matcher.group(1)))
                    : "00";
            return number + "-" + slugify(row.name());
        }
        // Lignes verrouillées (Bonus Article, Challenge Pack) : identifiant propre au chapitre.
        return chapterId + "-" + slugify(row.num());
    }

    private static String uniqueSlug(String base, Set<String> usedSlugs) {
        String slug = base;
        int suffix = 2;
        while (!usedSlugs.add(slug)) {
            slug = base + "-" + suffix++;
        }
        return slug;
    }

    private static String slugify(String value) {
        if (value == null || value.isBlank()) return "exercice";
        String normalized = Normalizer.normalize(value, Normalizer.Form.NFD)
                .replaceAll("\\p{M}+", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-+|-+$)", "");
        return normalized.isEmpty() ? "exercice" : normalized;
    }
}
