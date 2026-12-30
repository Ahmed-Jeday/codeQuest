package tn.codequest.academic.model;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "room_students", uniqueConstraints = {
        @UniqueConstraint(name = "uk_room_students", columnNames = {"room_id", "student_id"})
})
public class RoomStudent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_id", nullable = false)
    private Long roomId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "joined_at", nullable = false)
    private Instant joinedAt;

    protected RoomStudent() {}

    public RoomStudent(Long roomId, Long studentId) {
        this.roomId = roomId;
        this.studentId = studentId;
        this.joinedAt = Instant.now();
    }

    public Long getId() { return id; }
    public Long getRoomId() { return roomId; }
    public Long getStudentId() { return studentId; }
    public Instant getJoinedAt() { return joinedAt; }
}
