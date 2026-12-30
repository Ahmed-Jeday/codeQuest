package tn.codequest.course.model;

import jakarta.persistence.*;

@Entity
@Table(name = "exercises")
public class Exercise {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "lesson_id", nullable = false)
    private Long lessonId;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String question;

    @Column(name = "starter_code", columnDefinition = "TEXT")
    private String starterCode;

    /** Libellé de la ligne dans le chapitre (ex. "Exercise 1", "Bonus Article"). */
    @Column(length = 64)
    private String label;

    /** Nom de l'exercice (ex. "First Program"). */
    @Column
    private String title;

    /** Lien vers l'exercice quand il est débloqué, null sinon. */
    @Column(length = 255)
    private String href;

    /** Ordre d'affichage dans le chapitre. */
    @Column(nullable = false)
    private int position;

    /** Identifiant stable utilisé dans l'URL de la page d'exercice (ex. "01-first-program"). */
    @Column(length = 160)
    private String slug;

    /** Description affichée dans la page d'exercice. */
    @Column(columnDefinition = "TEXT")
    private String description;

    /** Indice affiché dans l'accordéon "Hint". */
    @Column(columnDefinition = "TEXT")
    private String hint;

    /** Solution de référence affichée dans l'accordéon "Solution". */
    @Column(columnDefinition = "TEXT")
    private String solution;

    /** XP gagnés lorsque l'exercice est réussi. */
    @Column(name = "xp_reward")
    private Integer xpReward;

    protected Exercise() {}

    public Exercise(Long lessonId, String question, String starterCode) {
        this.lessonId = lessonId;
        this.question = question;
        this.starterCode = starterCode;
        this.position = 0;
        this.xpReward = 10;
    }

    public Exercise(Long lessonId, String slug, String label, String title, String href, int position,
                    String question, String starterCode, String description, String hint, String solution,
                    int xpReward) {
        this.lessonId = lessonId;
        this.slug = slug;
        this.label = label;
        this.title = title;
        this.href = href;
        this.position = position;
        this.question = question;
        this.starterCode = starterCode;
        this.description = description;
        this.hint = hint;
        this.solution = solution;
        this.xpReward = xpReward;
    }

    public void update(String slug, String label, String title, String href, int position,
                       String question, String starterCode, String description, String hint, String solution,
                       int xpReward) {
        this.slug = slug;
        this.label = label;
        this.title = title;
        this.href = href;
        this.position = position;
        this.question = question;
        this.starterCode = starterCode;
        this.description = description;
        this.hint = hint;
        this.solution = solution;
        this.xpReward = xpReward;
    }

    public Long getId() { return id; }
    public Long getLessonId() { return lessonId; }
    public String getQuestion() { return question; }
    public String getStarterCode() { return starterCode; }
    public String getLabel() { return label; }
    public String getTitle() { return title; }
    public String getHref() { return href; }
    public int getPosition() { return position; }
    public String getSlug() { return slug; }
    public String getDescription() { return description; }
    public String getHint() { return hint; }
    public String getSolution() { return solution; }
    public int getXpReward() { return xpReward != null ? xpReward : 0; }
}
