package tn.codequest.assessment.service;

import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;
import java.io.IOException;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class CodeChecker {
    public record CheckResult(boolean passed, String message) {}
    public record Rule(String className, List<String> privateFields, List<String> methods) {}

    private static final Pattern CLASS_NAME_PATTERN = Pattern.compile("\\bclass\\s+([A-Za-z_][A-Za-z0-9_]*)");

    private static final Map<Long, Rule> RULES = Map.of(
            1L, new Rule("Etudiant", List.of("nom"), List.of("afficher")),
            2L, new Rule("Etudiant", List.of("note"), List.of("getNote")),
            3L, new Rule("EtudiantMaster", List.of(), List.of("decrire"))
    );

    public CheckResult check(Long exerciseId, String code) {
        if (code == null || code.isBlank()) {
            return new CheckResult(false, "Le code soumis est vide");
        }
        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        if (compiler == null) {
            throw new IllegalStateException("JDK requis : ToolProvider.getSystemJavaCompiler() est null");
        }

        Rule rule = RULES.get(exerciseId);
        String className = rule != null ? rule.className() : detectClassName(code);

        Path tempDir = null;
        try {
            tempDir = Files.createTempDirectory("codequest-check-");
            Path sourceFile = tempDir.resolve(className + ".java");
            Files.writeString(sourceFile, code, StandardCharsets.UTF_8);

            DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<>();
            try (StandardJavaFileManager fm = compiler.getStandardFileManager(diagnostics, null, StandardCharsets.UTF_8)) {
                Iterable<? extends JavaFileObject> units = fm.getJavaFileObjectsFromFiles(List.of(sourceFile.toFile()));
                JavaCompiler.CompilationTask task = compiler.getTask(
                        null, fm, diagnostics, List.of("-d", tempDir.toString()), null, units);
                boolean compiled = Boolean.TRUE.equals(task.call());
                if (!compiled) {
                    String errors = diagnostics.getDiagnostics().stream()
                            .filter(d -> d.getKind() == Diagnostic.Kind.ERROR)
                            .map(d -> "Ligne " + d.getLineNumber() + ": " + d.getMessage(null))
                            .collect(Collectors.joining("\n"));
                    return new CheckResult(false, errors.isBlank() ? "Erreur de compilation" : errors);
                }
            }

            if (rule != null) {
                return inspectCompiledClass(tempDir, rule);
            }
            return new CheckResult(true, "Compilation réussie");
        } catch (IOException e) {
            throw new IllegalStateException("Erreur lors de la vérification du code", e);
        } finally {
            deleteRecursively(tempDir);
        }
    }

    private CheckResult inspectCompiledClass(Path classesDir, Rule rule) {
        try (URLClassLoader loader = new URLClassLoader(new URL[]{classesDir.toUri().toURL()}, getClass().getClassLoader())) {
            Class<?> clazz = Class.forName(rule.className(), false, loader);

            for (String expectedField : rule.privateFields()) {
                Field field;
                try {
                    field = clazz.getDeclaredField(expectedField);
                } catch (NoSuchFieldException e) {
                    return new CheckResult(false, "Attribut manquant : " + expectedField);
                }
                if (!Modifier.isPrivate(field.getModifiers())) {
                    return new CheckResult(false, "L'attribut '" + expectedField + "' doit être private");
                }
            }

            for (String expectedMethod : rule.methods()) {
                boolean found = false;
                for (Method m : clazz.getDeclaredMethods()) {
                    if (m.getName().equals(expectedMethod)) {
                        found = true;
                        break;
                    }
                }
                if (!found) {
                    return new CheckResult(false, "Méthode manquante : " + expectedMethod + "()");
                }
            }

            return new CheckResult(true, "Code validé avec succès");
        } catch (ClassNotFoundException e) {
            return new CheckResult(false, "Classe attendue introuvable : " + rule.className());
        } catch (IOException e) {
            throw new IllegalStateException("Erreur de chargement de la classe compilée", e);
        }
    }

    private String detectClassName(String code) {
        Matcher m = CLASS_NAME_PATTERN.matcher(code);
        return m.find() ? m.group(1) : "Solution";
    }

    private void deleteRecursively(Path dir) {
        if (dir == null || !Files.exists(dir)) return;
        try (Stream<Path> walk = Files.walk(dir)) {
            walk.sorted(Comparator.reverseOrder()).forEach(p -> {
                try {
                    Files.deleteIfExists(p);
                } catch (IOException ignored) {}
            });
        } catch (IOException ignored) {}
    }
}
