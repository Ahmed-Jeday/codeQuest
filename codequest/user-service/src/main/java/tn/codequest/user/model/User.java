package tn.codequest.user.model;

import jakarta.persistence.*;
import org.mindrot.jbcrypt.BCrypt;

@Entity
@Table(name = "users")
public class User {
    private static final int BCRYPT_COST = 12;

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @Column(unique = true, nullable = false)
    private String email;
    @Column(name = "password_hash", nullable = false, length = 60)
    private String passwordHash;
    private String role;

    protected User() {}

    /** Le mot de passe reçu est en clair ; on stocke directement son hash bcrypt. */
    public User(String name, String email, String plainPassword, String role) {
        this.name = name;
        this.email = email;
        this.passwordHash = BCrypt.hashpw(plainPassword, BCrypt.gensalt(BCRYPT_COST));
        this.role = role;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getRole() { return role; }

    /** Vérifie un mot de passe en clair contre le hash stocké. */
    public boolean hasPassword(String plainPassword) {
        return plainPassword != null
                && passwordHash != null
                && BCrypt.checkpw(plainPassword, passwordHash);
    }
}
