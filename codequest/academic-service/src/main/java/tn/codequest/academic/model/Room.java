package tn.codequest.academic.model;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "rooms", uniqueConstraints = {
        @UniqueConstraint(name = "uk_rooms_code", columnNames = "code")
})
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "professor_id", nullable = false)
    private Long professorId;

    /** Code à 6 chiffres généré côté serveur et unique en base. */
    @Column(nullable = false, length = 6)
    private String code;

    /** ACTIVE ou CLOSED. */
    @Column(nullable = false, length = 16)
    private String status;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected Room() {}

    public Room(String name, Long professorId, String code, String status) {
        this.name = name;
        this.professorId = professorId;
        this.code = code;
        this.status = status;
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public Long getProfessorId() { return professorId; }
    public String getCode() { return code; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }

    public boolean isActive() { return "ACTIVE".equals(status); }

    public void close() { this.status = "CLOSED"; }
}
