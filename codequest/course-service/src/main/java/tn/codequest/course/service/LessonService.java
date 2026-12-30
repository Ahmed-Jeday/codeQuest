package tn.codequest.course.service;

import tn.codequest.course.model.Course;
import tn.codequest.course.model.Exercise;
import tn.codequest.course.model.Lesson;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

public class LessonService {
    public List<Lesson> getLessonsByCourse(Long courseId) {
        return JpaUtil.read(em -> {
            if (em.find(Course.class, courseId) == null) {
                throw new NoSuchElementException("Cours introuvable : " + courseId);
            }
            return em.createQuery(
                            "SELECT l FROM Lesson l WHERE l.courseId = :cid ORDER BY l.position, l.id",
                            Lesson.class)
                    .setParameter("cid", courseId)
                    .getResultList();
        });
    }

    public Exercise getExerciseByLesson(Long lessonId) {
        return JpaUtil.read(em -> {
            if (em.find(Lesson.class, lessonId) == null) {
                throw new NoSuchElementException("Leçon introuvable : " + lessonId);
            }
            Exercise ex = em.createQuery(
                            "SELECT e FROM Exercise e WHERE e.lessonId = :lid",
                            Exercise.class)
                    .setParameter("lid", lessonId)
                    .getResultStream().findFirst().orElse(null);
            if (ex == null) {
                throw new NoSuchElementException("Aucun exercice pour la leçon : " + lessonId);
            }
            return ex;
        });
    }

    public Exercise getExerciseById(Long exerciseId) {
        Exercise ex = JpaUtil.read(em -> em.find(Exercise.class, exerciseId));
        if (ex == null) {
            throw new NoSuchElementException("Exercice introuvable : " + exerciseId);
        }
        return ex;
    }

    public List<Exercise> listExercises() {
        return JpaUtil.read(em -> em.createQuery(
                        "SELECT e FROM Exercise e ORDER BY e.lessonId, e.position, e.id",
                        Exercise.class)
                .getResultList());
    }

    public record ExerciseDetailDto(
            Long id,
            Long lessonId,
            String chapterSlug,
            String chapterTitle,
            String slug,
            String label,
            String title,
            String href,
            int position,
            String question,
            String starterCode,
            String description,
            String hint,
            String solution,
            int xpReward) {}

    /** Exercice complet (contenu de la page d'exercice) retrouvé par son slug. */
    public ExerciseDetailDto getExerciseDetailBySlug(String slug) {
        if (slug == null || slug.isBlank()) {
            throw new IllegalArgumentException("slug est obligatoire");
        }
        return JpaUtil.read(em -> {
            Exercise ex = em.createQuery(
                            "SELECT e FROM Exercise e WHERE e.slug = :slug", Exercise.class)
                    .setParameter("slug", slug.trim())
                    .setMaxResults(1)
                    .getResultStream()
                    .findFirst()
                    .orElse(null);
            if (ex == null) {
                throw new NoSuchElementException("Exercice introuvable : " + slug);
            }
            Lesson lesson = em.find(Lesson.class, ex.getLessonId());
            String chapterSlug = lesson != null
                    ? (lesson.getSlug() != null ? lesson.getSlug() : String.valueOf(lesson.getId()))
                    : null;
            String chapterTitle = lesson != null ? lesson.getTitle().trim() : null;
            return new ExerciseDetailDto(
                    ex.getId(),
                    ex.getLessonId(),
                    chapterSlug,
                    chapterTitle,
                    ex.getSlug(),
                    ex.getLabel(),
                    ex.getTitle(),
                    ex.getHref(),
                    ex.getPosition(),
                    ex.getQuestion(),
                    ex.getStarterCode(),
                    ex.getDescription(),
                    ex.getHint(),
                    ex.getSolution(),
                    ex.getXpReward());
        });
    }

    public record ExerciseRowDto(String num, String name, String href) {}
    public record ChapterDto(
            String id,
            String num,
            String title,
            boolean club,
            String kind,
            int desktopHeight,
            int mobileHeight,
            String description,
            List<ExerciseRowDto> rows) {}

    /** Chapitres du cours avec leurs lignes d'exercices, au format attendu par la page Java du frontend. */
    public List<ChapterDto> getChaptersByCourse(Long courseId) {
        return JpaUtil.read(em -> {
            if (em.find(Course.class, courseId) == null) {
                throw new NoSuchElementException("Cours introuvable : " + courseId);
            }
            List<Lesson> lessons = em.createQuery(
                            "SELECT l FROM Lesson l WHERE l.courseId = :cid ORDER BY l.position, l.id",
                            Lesson.class)
                    .setParameter("cid", courseId)
                    .getResultList();

            List<ChapterDto> chapters = new ArrayList<>();
            for (Lesson lesson : lessons) {
                List<Exercise> exercises = em.createQuery(
                                "SELECT e FROM Exercise e WHERE e.lessonId = :lid ORDER BY e.position, e.id",
                                Exercise.class)
                        .setParameter("lid", lesson.getId())
                        .getResultList();
                List<ExerciseRowDto> rows = exercises.stream()
                        .map(e -> new ExerciseRowDto(e.getLabel(), e.getTitle(), e.getHref()))
                        .toList();
                String id = lesson.getSlug() != null ? lesson.getSlug() : String.valueOf(lesson.getId());
                chapters.add(new ChapterDto(
                        id,
                        lesson.getNum(),
                        lesson.getTitle(),
                        lesson.isClub(),
                        lesson.getKind() != null ? lesson.getKind() : "exercises",
                        lesson.getDesktopHeight(),
                        lesson.getMobileHeight(),
                        lesson.getContent(),
                        rows));
            }
            return chapters;
        });
    }
}
