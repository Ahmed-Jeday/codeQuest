package tn.codequest.assessment.model;

import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "quiz_id", nullable = false)
    private Long quizId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String text;

    protected Question() {}

    public Question(Long quizId, String text) {
        this.quizId = quizId;
        this.text = text;
    }

    public Long getId() { return id; }
    public Long getQuizId() { return quizId; }
    public String getText() { return text; }
}
