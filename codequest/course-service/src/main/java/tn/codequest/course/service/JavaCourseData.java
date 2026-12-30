package tn.codequest.course.service;

import java.util.List;

/**
 * Contenu statique du cours Java (miroir de frontend/.../codedex/java-data.ts).
 * Ces données sont persistées dans course_db par {@link CourseService#seed()}
 * puis servies au frontend via GET /api/courses/{id}/chapters.
 */
public final class JavaCourseData {
    public record Row(String num, String name, String href) {}
    public record Chapter(
            String id,
            String num,
            String title,
            boolean club,
            String kind,
            int desktopHeight,
            int mobileHeight,
            String description,
            List<Row> rows) {}

    private JavaCourseData() {}

    public static final List<Chapter> CHAPTERS = List.of(
            new Chapter("hello-world", "1", "Hello World ", false, "exercises", 515, 584,
                    "Learn the basics of Java and write your first program!",
                    List.of(
                            new Row("Exercise 1", "First Program", "/java/01-first-program"),
                            new Row("Exercise 2", "Hello World", null),
                            new Row("Exercise 3", "Cooking Mama", null),
                            new Row("Exercise 4", "RuneScape Logs", null),
                            new Row("Exercise 5", "Spotify Wrapped", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null))),
            new Chapter("variables", "2", "Variables ", false, "exercises", 515, 584,
                    "Create variables and learn about data types.",
                    List.of(
                            new Row("Exercise 6", "Storage Box", "/java/06-storage-box"),
                            new Row("Exercise 7", "ID Card", null),
                            new Row("Exercise 8", "Operation 0", null),
                            new Row("Exercise 9", "Escape Room", null),
                            new Row("Exercise 10", "Club Penguin", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null))),
            new Chapter("control-flow", "3", "Control Flow ", true, "exercises", 596, 736,
                    "Explore how programs \"make decisions\" with if/else statements, relational operators, *and* logical operators.",
                    List.of(
                            new Row("Exercise 11", "Oatmeal", "/java/11-oatmeal"),
                            new Row("Exercise 12", "Cat Owner", null),
                            new Row("Exercise 13", "Dog Owner", null),
                            new Row("Exercise 14", "Rollercoaster", null),
                            new Row("Exercise 15", "Coffee Order", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null),
                            new Row("Challenge Pack", "Complete chapter to unlock", null))),
            new Chapter("loops", "4", "Loops ", true, "exercises", 572, 712,
                    "Repeat a block of code with while loops and for loops over, and over, and over again.",
                    List.of(
                            new Row("Exercise 16", "Rainbow Nums", "/java/16-rainbow-nums"),
                            new Row("Exercise 17", "All the While", null),
                            new Row("Exercise 18", "Affirmations", null),
                            new Row("Exercise 19", "Hit the Breaks", null),
                            new Row("Exercise 20", "Playing Cards", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null),
                            new Row("Challenge Pack", "Complete chapter to unlock", null))),
            new Chapter("checkpoint", null, "Checkpoint Project ", true, "checkpoint", 258, 282,
                    null, List.of()),
            new Chapter("arrays", "5", "Arrays ", true, "exercises", 630, 800,
                    "Learn how to create, access, and update an array.",
                    List.of(
                            new Row("Exercise 21", "Survival Pack", "/java/21-survival-pack"),
                            new Row("Exercise 22", "Position 0", null),
                            new Row("Exercise 23", "Gibberish", null),
                            new Row("Exercise 24", "Chill Lounge Friday Afternoon", null),
                            new Row("Exercise 25", "Clue", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null),
                            new Row("Challenge Pack", "Complete chapter to unlock", null))),
            new Chapter("methods", "6", "Methods ", true, "exercises", 515, 576,
                    "Learn how to create, access, and update an array.",
                    List.of(
                            new Row("Exercise 26", "Double Square", "/java/26-double-square"),
                            new Row("Exercise 27", "222", null),
                            new Row("Exercise 28", "TV Channels", null),
                            new Row("Exercise 29", "Return Bins", null),
                            new Row("Exercise 30", "Voicemail", null),
                            new Row("Exercise 31", "Earth's Moon", null))),
            new Chapter("classes-and-objects", "7", "Classes and Objects ", true, "exercises", 572, 688,
                    "Learn how to create, use, and manage objects.",
                    List.of(
                            new Row("Exercise 32", "Neopet", "/java/32-neopet"),
                            new Row("Exercise 33", "Gravatia", null),
                            new Row("Exercise 34", "Under Construction", null),
                            new Row("Exercise 35", "iMacs", null),
                            new Row("Exercise 36", "Virtual Pet", null),
                            new Row("Exercise 37", "Good Coffee, Great Coffee", null),
                            new Row("Bonus Article", "Complete chapter to unlock", null))),
            new Chapter("utility-classes", "8", "Utility Classes ", true, "exercises", 458, 488,
                    "Learn utility classes in Java.",
                    List.of(
                            new Row("Exercise 38", "Word Counter", "/java/38-word-counter"),
                            new Row("Exercise 39", "Is This Your Card?", null),
                            new Row("Exercise 40", "Rocket", null),
                            new Row("Exercise 41", "Bells", null),
                            new Row("Exercise 42", "Coin Exchange", null))),
            new Chapter("final", null, "Final Project ", true, "final", 344, 414,
                    null, List.of()),
            new Chapter("certificate", null, "Course Certificate ", true, "certificate", 457, 529,
                    null, List.of())
    );
}
