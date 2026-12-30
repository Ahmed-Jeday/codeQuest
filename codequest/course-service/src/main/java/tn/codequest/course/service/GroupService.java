package tn.codequest.course.service;

import tn.codequest.course.client.UserClient;
import tn.codequest.course.model.ClassGroup;
import tn.codequest.course.model.Course;
import tn.codequest.course.model.GroupMember;

import java.util.List;
import java.util.NoSuchElementException;

public class GroupService {
    public record GroupDetailsDto(Long id, String name, Long courseId, Long teacherId, String year, List<Long> studentIds) {}

    private final UserClient userClient;

    public GroupService(UserClient userClient) {
        this.userClient = userClient;
    }

    public List<ClassGroup> listGroups() {
        return JpaUtil.read(em ->
                em.createQuery("SELECT g FROM ClassGroup g ORDER BY g.id", ClassGroup.class).getResultList());
    }

    public GroupDetailsDto getGroupWithMembers(Long groupId) {
        return JpaUtil.read(em -> {
            ClassGroup group = em.find(ClassGroup.class, groupId);
            if (group == null) {
                throw new NoSuchElementException("Groupe introuvable : " + groupId);
            }
            List<Long> studentIds = em.createQuery(
                            "SELECT gm.userId FROM GroupMember gm WHERE gm.groupId = :gid ORDER BY gm.id",
                            Long.class)
                    .setParameter("gid", groupId)
                    .getResultList();
            return new GroupDetailsDto(
                    group.getId(), group.getName(), group.getCourseId(),
                    group.getTeacherId(), group.getYear(), studentIds);
        });
    }

    public ClassGroup createGroup(String name, Long courseId, Long teacherId, String year) {
        if (name == null || name.isBlank() || courseId == null || teacherId == null || year == null || year.isBlank()) {
            throw new IllegalArgumentException("name, courseId, teacherId et year sont obligatoires");
        }

        // Vérifier le professeur auprès de user-service (503 si indisponible)
        UserClient.UserDto teacher = userClient.getUser(teacherId);
        if (teacher == null) {
            throw new NoSuchElementException("Professeur introuvable : " + teacherId);
        }
        if (!"PROFESSOR".equals(teacher.role())) {
            throw new IllegalArgumentException("L'utilisateur " + teacherId + " n'a pas le rôle PROFESSOR");
        }

        return JpaUtil.inTx(em -> {
            if (em.find(Course.class, courseId) == null) {
                throw new NoSuchElementException("Cours introuvable : " + courseId);
            }
            ClassGroup group = new ClassGroup(name.trim(), courseId, teacherId, year.trim());
            em.persist(group);
            return group;
        });
    }

    public GroupMember addMember(Long groupId, Long userId) {
        if (groupId == null || userId == null) {
            throw new IllegalArgumentException("groupId et userId sont obligatoires");
        }
        UserClient.UserDto user = userClient.getUser(userId);
        if (user == null) {
            throw new NoSuchElementException("Utilisateur introuvable : " + userId);
        }

        return JpaUtil.inTx(em -> {
            if (em.find(ClassGroup.class, groupId) == null) {
                throw new NoSuchElementException("Groupe introuvable : " + groupId);
            }
            Long existing = em.createQuery(
                            "SELECT COUNT(gm) FROM GroupMember gm WHERE gm.groupId = :gid AND gm.userId = :uid",
                            Long.class)
                    .setParameter("gid", groupId)
                    .setParameter("uid", userId)
                    .getSingleResult();
            if (existing > 0) {
                throw new IllegalStateException("L'utilisateur est déjà membre de ce groupe");
            }
            GroupMember member = new GroupMember(groupId, userId);
            em.persist(member);
            return member;
        });
    }
}
