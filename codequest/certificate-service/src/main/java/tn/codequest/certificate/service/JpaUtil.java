package tn.codequest.certificate.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.EntityTransaction;
import jakarta.persistence.Persistence;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

public final class JpaUtil {
    private static final EntityManagerFactory EMF = buildEmf();

    private JpaUtil() {}

    private static EntityManagerFactory buildEmf() {
        Map<String, String> props = new HashMap<>();
        putIfPresent(props, "jakarta.persistence.jdbc.url", "DB_URL");
        putIfPresent(props, "jakarta.persistence.jdbc.user", "DB_USER");
        putIfPresent(props, "jakarta.persistence.jdbc.password", "DB_PASSWORD");
        return Persistence.createEntityManagerFactory("certificatePU", props);
    }

    private static void putIfPresent(Map<String, String> props, String jpaKey, String envKey) {
        String val = System.getenv(envKey);
        if (val != null && !val.isBlank()) {
            props.put(jpaKey, val);
        }
    }

    public static <T> T read(Function<EntityManager, T> work) {
        try (EntityManager em = EMF.createEntityManager()) {
            return work.apply(em);
        }
    }

    public static <T> T inTx(Function<EntityManager, T> work) {
        try (EntityManager em = EMF.createEntityManager()) {
            EntityTransaction tx = em.getTransaction();
            try {
                tx.begin();
                T result = work.apply(em);
                tx.commit();
                return result;
            } finally {
                if (tx.isActive()) {
                    tx.rollback();
                }
            }
        }
    }
}
