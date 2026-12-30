package tn.codequest.assessment.model;

import jakarta.persistence.*;

@Entity
@Table(name = "answers")
public class Answer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "question_id", nullable = false)
    private Long questionId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String text;

    @Column(nullable = false)
    private boolean correct;

    protected Answer() {}

    public Answer(Long questionId, String text, boolean correct) {
        this.questionId = questionId;
        this.text = text;
        this.correct = correct;
    }

    public Long getId() { return id; }
    public Long getQuestionId() { return questionId; }
    public String getText() { return text; }
    public boolean isCorrect() { return correct; }
}
