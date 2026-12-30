package tn.codequest.course.model;

import jakarta.persistence.*;

@Entity
@Table(name = "lessons")
public class Lesson {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(nullable = false)
    private int position;

    /** Identifiant stable du chapitre (ex. "hello-world"), utilisé pour la synchronisation. */
    @Column(length = 120)
    private String slug;

    /** Numéro affiché dans la pastille du chapitre (ex. "1"), null pour les projets. */
    @Column(name = "chapter_num", length = 16)
    private String chapterNum;

    /** Chapitre réservé aux membres du Club. */
    @Column(name = "club")
    private Boolean club;

    /** Type de chapitre : exercises, checkpoint, final, certificate. */
    @Column(length = 32)
    private String kind;

    @Column(name = "desktop_height")
    private Integer desktopHeight;

    @Column(name = "mobile_height")
    private Integer mobileHeight;

    protected Lesson() {}

    public Lesson(Long courseId, String title, String content, int position) {
        this.courseId = courseId;
        this.title = title;
        this.content = content;
        this.position = position;
        this.club = false;
        this.kind = "exercises";
    }

    public Lesson(Long courseId, String slug, String chapterNum, String title, boolean club, String kind,
                  int desktopHeight, int mobileHeight, String content, int position) {
        this.courseId = courseId;
        this.slug = slug;
        this.chapterNum = chapterNum;
        this.title = title;
        this.club = club;
        this.kind = kind;
        this.desktopHeight = desktopHeight;
        this.mobileHeight = mobileHeight;
        this.content = content;
        this.position = position;
    }

    public void update(String slug, String chapterNum, String title, boolean club, String kind,
                       int desktopHeight, int mobileHeight, String content, int position) {
        this.slug = slug;
        this.chapterNum = chapterNum;
        this.title = title;
        this.club = club;
        this.kind = kind;
        this.desktopHeight = desktopHeight;
        this.mobileHeight = mobileHeight;
        this.content = content;
        this.position = position;
    }

    public Long getId() { return id; }
    public Long getCourseId() { return courseId; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
    public int getPosition() { return position; }
    public String getSlug() { return slug; }
    public String getNum() { return chapterNum; }
    public boolean isClub() { return Boolean.TRUE.equals(club); }
    public String getKind() { return kind; }
    public int getDesktopHeight() { return desktopHeight != null ? desktopHeight : 0; }
    public int getMobileHeight() { return mobileHeight != null ? mobileHeight : 0; }
}
