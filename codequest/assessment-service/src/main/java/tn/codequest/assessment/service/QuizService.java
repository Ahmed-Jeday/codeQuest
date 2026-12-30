package tn.codequest.assessment.service;

import tn.codequest.assessment.model.Answer;
import tn.codequest.assessment.model.Attempt;
import tn.codequest.assessment.model.Question;
import tn.codequest.assessment.model.Quiz;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

public class QuizService {
    public record AnswerView(Long id, String text) {}
    public record QuestionView(Long id, String text, List<AnswerView> answers) {}
    public record QuizView(Long id, Long courseId, String title, List<QuestionView> questions) {}
    public record AttemptCreatedView(Long attemptId, double score, boolean passed) {}
    public record AttemptDetailsView(Long id, Long userId, Long quizId, Long courseId, double score, double scorePercent, boolean passed, Instant createdAt) {}

    private static final double PASS_THRESHOLD = 60.0;

    public QuizView getQuiz(Long quizId) {
        return JpaUtil.read(em -> {
            Quiz quiz = em.find(Quiz.class, quizId);
            if (quiz == null) {
                throw new NoSuchElementException("Quiz introuvable : " + quizId);
            }
            List<Question> questions = em.createQuery(
                            "SELECT q FROM Question q WHERE q.quizId = :qid ORDER BY q.id",
                            Question.class)
                    .setParameter("qid", quizId)
                    .getResultList();

            List<QuestionView> questionViews = new ArrayList<>();
            for (Question q : questions) {
                List<AnswerView> answerViews = em.createQuery(
                                "SELECT a FROM Answer a WHERE a.questionId = :questionId ORDER BY a.id",
                                Answer.class)
                        .setParameter("questionId", q.getId())
                        .getResultList()
                        .stream()
                        .map(a -> new AnswerView(a.getId(), a.getText()))
                        .toList();
                questionViews.add(new QuestionView(q.getId(), q.getText(), answerViews));
            }
            return new QuizView(quiz.getId(), quiz.getCourseId(), quiz.getTitle(), questionViews);
        });
    }

    public AttemptCreatedView submitAttempt(Long quizId, Long userId, Map<Long, Long> submittedAnswers) {
        if (quizId == null || userId == null || submittedAnswers == null) {
            throw new IllegalArgumentException("quizId, userId et answers sont obligatoires");
        }

        return JpaUtil.inTx(em -> {
            if (em.find(Quiz.class, quizId) == null) {
                throw new NoSuchElementException("Quiz introuvable : " + quizId);
            }
            List<Question> questions = em.createQuery(
                            "SELECT q FROM Question q WHERE q.quizId = :qid",
                            Question.class)
                    .setParameter("qid", quizId)
                    .getResultList();
            if (questions.isEmpty()) {
                throw new IllegalStateException("Ce quiz ne contient aucune question");
            }

            Map<Long, Question> questionMap = questions.stream()
                    .collect(Collectors.toMap(Question::getId, q -> q));

            int correctCount = 0;
            for (Map.Entry<Long, Long> entry : submittedAnswers.entrySet()) {
                Long questionId = entry.getKey();
                Long answerId = entry.getValue();
                if (!questionMap.containsKey(questionId)) {
                    throw new IllegalArgumentException("La question " + questionId + " n'appartient pas au quiz " + quizId);
                }
                Answer answer = answerId != null ? em.find(Answer.class, answerId) : null;
                if (answer == null || !answer.getQuestionId().equals(questionId)) {
                    throw new IllegalArgumentException("La réponse " + answerId + " n'appartient pas à la question " + questionId);
                }
                if (answer.isCorrect()) {
                    correctCount++;
                }
            }

            double score = (correctCount * 100.0) / questions.size();
            boolean passed = score >= PASS_THRESHOLD;
            Attempt attempt = new Attempt(userId, quizId, score, passed);
            em.persist(attempt);
            return new AttemptCreatedView(attempt.getId(), score, passed);
        });
    }

    public AttemptDetailsView getAttempt(Long attemptId) {
        return JpaUtil.read(em -> {
            Attempt attempt = em.find(Attempt.class, attemptId);
            if (attempt == null) {
                throw new NoSuchElementException("Tentative introuvable : " + attemptId);
            }
            Quiz quiz = em.find(Quiz.class, attempt.getQuizId());
            Long courseId = quiz != null ? quiz.getCourseId() : null;
            return new AttemptDetailsView(
                    attempt.getId(),
                    attempt.getUserId(),
                    attempt.getQuizId(),
                    courseId,
                    attempt.getScore(),
                    attempt.getScore(),
                    attempt.isPassed(),
                    attempt.getCreatedAt());
        });
    }

    /** Insère un quiz Java (POO) de 5 questions au premier démarrage. */
    public void seedIfEmpty() {
        JpaUtil.inTx(em -> {
            Long count = em.createQuery("SELECT COUNT(q) FROM Quiz q", Long.class).getSingleResult();
            if (count > 0) {
                return null;
            }
            Quiz quiz = new Quiz(1L, "Quiz Java — Programmation Orientée Objet");
            em.persist(quiz);

            addQuestion(em, quiz.getId(), "Quel mot-clé permet d'hériter d'une classe en Java ?",
                    List.of("extends", "implements", "inherits"), 0);
            addQuestion(em, quiz.getId(), "Quel modificateur restreint l'accès d'un attribut à sa propre classe ?",
                    List.of("public", "private", "protected"), 1);
            addQuestion(em, quiz.getId(), "Quelle annotation indique la redéfinition d'une méthode ?",
                    List.of("@Overload", "@Override", "@Virtual"), 1);
            addQuestion(em, quiz.getId(), "Comment appelle-t-on le constructeur de la classe parente ?",
                    List.of("parent()", "this()", "super()"), 2);
            addQuestion(em, quiz.getId(), "Quel principe consiste à cacher l'état interne d'un objet ?",
                    List.of("L'encapsulation", "La compilation", "La sérialisation"), 0);
            return null;
        });
    }

    private void addQuestion(jakarta.persistence.EntityManager em, Long quizId, String text, List<String> choices, int correctIdx) {
        Question q = new Question(quizId, text);
        em.persist(q);
        for (int i = 0; i < choices.size(); i++) {
            em.persist(new Answer(q.getId(), choices.get(i), i == correctIdx));
        }
    }
}
