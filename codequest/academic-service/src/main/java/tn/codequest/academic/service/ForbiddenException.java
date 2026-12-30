package tn.codequest.academic.service;

/** Accès refusé (403) : rôle inadapté ou étudiant non inscrit dans la salle. */
public class ForbiddenException extends RuntimeException {
    public ForbiddenException(String message) {
        super(message);
    }
}
