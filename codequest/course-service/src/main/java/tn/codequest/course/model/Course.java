package tn.codequest.course.model;

import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 64)
    private String language;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private boolean available;

    @Column(name = "xp_reward", nullable = false)
    private int xpReward = 100;

    protected Course() {}

    public Course(String title, String language, String description, boolean available, int xpReward) {
        this.title = title;
        this.language = language;
        this.description = description;
        this.available = available;
        this.xpReward = xpReward > 0 ? xpReward : 100;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getLanguage() { return language; }
    public String getDescription() { return description; }
    public boolean isAvailable() { return available; }
    public int getXpReward() { return xpReward; }

    public void update(String title, String language, String description, Boolean available, Integer xpReward) {
        if (title != null && !title.isBlank()) this.title = title;
        if (language != null && !language.isBlank()) this.language = language;
        if (description != null) this.description = description;
        if (available != null) this.available = available;
        if (xpReward != null && xpReward > 0) this.xpReward = xpReward;
    }
}
