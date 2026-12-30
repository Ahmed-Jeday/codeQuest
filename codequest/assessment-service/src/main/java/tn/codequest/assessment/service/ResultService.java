package tn.codequest.assessment.service;

import tn.codequest.assessment.client.CourseClient;

import java.util.ArrayList;
import java.util.List;

public class ResultService {
    public record CourseResultsView(
            int passedExercises,
            int totalExercises,
            boolean allExercisesValidated,
            double exerciseAveragePercent,
            double quizScorePercent,
            double noteSur20) {}

    private final CourseClient courseClient;

    public ResultService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    public CourseResultsView getUserCourseResults(Long userId, Long courseId) {
        if (userId == null || courseId == null) {
            throw new IllegalArgumentException("userId et courseId sont obligatoires");
        }

        List<CourseClient.LessonDto> lessons = courseClient.getLessonsByCourse(courseId);
        List<Long> exerciseIds = new ArrayList<>();
        for (CourseClient.LessonDto lesson : lessons) {
            CourseClient.ExerciseDto ex = courseClient.getExerciseByLesson(lesson.id());
            if (ex != null && ex.id() != null) {
                exerciseIds.add(ex.id());
            }
        }

        int totalExercises = exerciseIds.size();
        return JpaUtil.read(em -> {
            int passedExercises = 0;
            if (!exerciseIds.isEmpty()) {
                Long passedCount = em.createQuery(
                                "SELECT COUNT(DISTINCT s.exerciseId) FROM Submission s " +
                                "WHERE s.userId = :uid AND s.passed = true AND s.exerciseId IN :eids",
                                Long.class)
                        .setParameter("uid", userId)
                        .setParameter("eids", exerciseIds)
                        .getSingleResult();
                passedExercises = passedCount.intValue();
            }

            Double bestQuiz = em.createQuery(
                            "SELECT MAX(a.score) FROM Attempt a, Quiz q " +
                            "WHERE a.quizId = q.id AND a.userId = :uid AND q.courseId = :cid",
                            Double.class)
                    .setParameter("uid", userId)
                    .setParameter("cid", courseId)
                    .getSingleResult();

            double quizScorePercent = bestQuiz != null ? bestQuiz : 0.0;
            double exerciseRate = totalExercises > 0 ? (passedExercises / (double) totalExercises) : 0.0;
            double exerciseAveragePercent = exerciseRate * 100.0;
            boolean allExercisesValidated = totalExercises > 0 && passedExercises == totalExercises;
            double noteSur20 = (0.6 * exerciseRate + 0.4 * (quizScorePercent / 100.0)) * 20.0;

            return new CourseResultsView(
                    passedExercises,
                    totalExercises,
                    allExercisesValidated,
                    exerciseAveragePercent,
                    quizScorePercent,
                    noteSur20);
        });
    }
}
