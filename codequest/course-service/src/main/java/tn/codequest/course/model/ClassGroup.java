package tn.codequest.course.model;

import jakarta.persistence.*;

@Entity
@Table(name = "class_groups")
public class ClassGroup {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "teacher_id", nullable = false)
    private Long teacherId;

    @Column(name = "academic_year", nullable = false, length = 32)
    private String year;

    protected ClassGroup() {}

    public ClassGroup(String name, Long courseId, Long teacherId, String year) {
        this.name = name;
        this.courseId = courseId;
        this.teacherId = teacherId;
        this.year = year;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public Long getCourseId() { return courseId; }
    public Long getTeacherId() { return teacherId; }
    public String getYear() { return year; }
}
