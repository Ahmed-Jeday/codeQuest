package tn.codequest.user.service;

import jakarta.persistence.*;
import tn.codequest.user.model.User;
import java.util.HashMap;
import java.util.Map;

public class UserService {
    private final EntityManagerFactory emf = buildEmf();

    private static EntityManagerFactory buildEmf() {
        Map<String, String> props = new HashMap<>();
        putIfPresent(props, "jakarta.persistence.jdbc.url", "DB_URL");
        putIfPresent(props, "jakarta.persistence.jdbc.user", "DB_USER");
        putIfPresent(props, "jakarta.persistence.jdbc.password", "DB_PASSWORD");
        return Persistence.createEntityManagerFactory("userPU", props);
    }

    private static void putIfPresent(Map<String, String> props, String jpaKey, String envKey) {
        String val = System.getenv(envKey);
        if (val != null && !val.isBlank()) {
            props.put(jpaKey, val);
        }
    }

    public User register(String name, String email, String password, String role) {
        if (blank(name) || blank(email) || blank(password))
            throw new IllegalArgumentException("Champs obligatoires manquants");
        if (password.length() < 6)
            throw new IllegalArgumentException("Mot de passe trop court (min. 6 caractères)");

        try (EntityManager em = emf.createEntityManager()) {
            EntityTransaction tx = em.getTransaction();
            try {
                tx.begin();
                if (findByEmail(em, email) != null)
                    throw new IllegalArgumentException("Email déjà utilisé");
                User user = new User(name, email, password,
                        "PROFESSOR".equals(role) ? "PROFESSOR" : "STUDENT");
                em.persist(user);
                tx.commit();
                return user;
            } finally {
                if (tx.isActive()) tx.rollback();
            }
        }
    }

    public User login(String email, String password) {
        try (EntityManager em = emf.createEntityManager()) {
            User user = findByEmail(em, email);
            if (user == null || !user.hasPassword(password))
                throw new IllegalArgumentException("Email ou mot de passe incorrect");
            return user;
        }
    }

    public User findById(Long id) {
        if (id == null) return null;
        try (EntityManager em = emf.createEntityManager()) {
            return em.find(User.class, id);
        }
    }

    private User findByEmail(EntityManager em, String email) {
        return em.createQuery("SELECT u FROM User u WHERE u.email = :email", User.class)
                .setParameter("email", email)
                .getResultStream().findFirst().orElse(null);
    }

    private boolean blank(String s) { return s == null || s.isBlank(); }
}
