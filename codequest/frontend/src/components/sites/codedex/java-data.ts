/**
 * Content captured from https://www.codedex.io/java
 * (docs/research/codedex-java/desktop-dom.html, chapters-parsed.json,
 * probe-heights.json, probe-build.json, probe-modals*.json).
 */

export type JavaChapterKind = "exercises" | "checkpoint" | "final" | "certificate";

export type JavaExerciseRow = {
  num: string;
  name: string;
  href: string | null;
};

export type JavaChapter = {
  id: string;
  /** Number shown inside the chapter circle, or null for icon chapters. */
  num: string | null;
  /** Source heading text (keeps the source's trailing space). */
  title: string;
  club: boolean;
  kind: JavaChapterKind;
  /** Inline pixel height measured on the source when the chapter is open (desktop accordion). */
  desktopHeight: number;
  /** Inline pixel height measured on the source when the chapter is open (mobile tabs accordion). */
  mobileHeight: number;
  description?: string;
  rows?: JavaExerciseRow[];
};

export const JAVA_CHAPTERS: JavaChapter[] = [
  {
    id: "hello-world",
    num: "1",
    title: "Hello World ",
    club: false,
    kind: "exercises",
    desktopHeight: 515,
    mobileHeight: 584,
    description: "Learn the basics of Java and write your first program!",
    rows: [
      { num: "Exercise 1", name: "First Program", href: "/java/01-first-program" },
      { num: "Exercise 2", name: "Hello World", href: null },
      { num: "Exercise 3", name: "Cooking Mama", href: null },
      { num: "Exercise 4", name: "RuneScape Logs", href: null },
      { num: "Exercise 5", name: "Spotify Wrapped", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "variables",
    num: "2",
    title: "Variables ",
    club: false,
    kind: "exercises",
    desktopHeight: 515,
    mobileHeight: 584,
    description: "Create variables and learn about data types.",
    rows: [
      { num: "Exercise 6", name: "Storage Box", href: "/java/06-storage-box" },
      { num: "Exercise 7", name: "ID Card", href: null },
      { num: "Exercise 8", name: "Operation 0", href: null },
      { num: "Exercise 9", name: "Escape Room", href: null },
      { num: "Exercise 10", name: "Club Penguin", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "control-flow",
    num: "3",
    title: "Control Flow ",
    club: true,
    kind: "exercises",
    desktopHeight: 596,
    mobileHeight: 736,
    description:
      'Explore how programs "make decisions" with if/else statements, relational operators, *and* logical operators.',
    rows: [
      { num: "Exercise 11", name: "Oatmeal", href: "/java/11-oatmeal" },
      { num: "Exercise 12", name: "Cat Owner", href: null },
      { num: "Exercise 13", name: "Dog Owner", href: null },
      { num: "Exercise 14", name: "Rollercoaster", href: null },
      { num: "Exercise 15", name: "Coffee Order", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
      { num: "Challenge Pack", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "loops",
    num: "4",
    title: "Loops ",
    club: true,
    kind: "exercises",
    desktopHeight: 572,
    mobileHeight: 712,
    description:
      "Repeat a block of code with while loops and for loops over, and over, and over again.",
    rows: [
      { num: "Exercise 16", name: "Rainbow Nums", href: "/java/16-rainbow-nums" },
      { num: "Exercise 17", name: "All the While", href: null },
      { num: "Exercise 18", name: "Affirmations", href: null },
      { num: "Exercise 19", name: "Hit the Breaks", href: null },
      { num: "Exercise 20", name: "Playing Cards", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
      { num: "Challenge Pack", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "checkpoint",
    num: null,
    title: "Checkpoint Project ",
    club: true,
    kind: "checkpoint",
    desktopHeight: 258,
    mobileHeight: 282,
  },
  {
    id: "arrays",
    num: "5",
    title: "Arrays ",
    club: true,
    kind: "exercises",
    desktopHeight: 630,
    mobileHeight: 800,
    description: "Learn how to create, access, and update an array.",
    rows: [
      { num: "Exercise 21", name: "Survival Pack", href: "/java/21-survival-pack" },
      { num: "Exercise 22", name: "Position 0", href: null },
      { num: "Exercise 23", name: "Gibberish", href: null },
      { num: "Exercise 24", name: "Chill Lounge Friday Afternoon", href: null },
      { num: "Exercise 25", name: "Clue", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
      { num: "Challenge Pack", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "methods",
    num: "6",
    title: "Methods ",
    club: true,
    kind: "exercises",
    desktopHeight: 515,
    mobileHeight: 576,
    description: "Learn how to create, access, and update an array.",
    rows: [
      { num: "Exercise 26", name: "Double Square", href: "/java/26-double-square" },
      { num: "Exercise 27", name: "222", href: null },
      { num: "Exercise 28", name: "TV Channels", href: null },
      { num: "Exercise 29", name: "Return Bins", href: null },
      { num: "Exercise 30", name: "Voicemail", href: null },
      { num: "Exercise 31", name: "Earth's Moon", href: null },
    ],
  },
  {
    id: "classes-and-objects",
    num: "7",
    title: "Classes and Objects ",
    club: true,
    kind: "exercises",
    desktopHeight: 572,
    mobileHeight: 688,
    description: "Learn how to create, use, and manage objects.",
    rows: [
      { num: "Exercise 32", name: "Neopet", href: "/java/32-neopet" },
      { num: "Exercise 33", name: "Gravatia", href: null },
      { num: "Exercise 34", name: "Under Construction", href: null },
      { num: "Exercise 35", name: "iMacs", href: null },
      { num: "Exercise 36", name: "Virtual Pet", href: null },
      { num: "Exercise 37", name: "Good Coffee, Great Coffee", href: null },
      { num: "Bonus Article", name: "Complete chapter to unlock", href: null },
    ],
  },
  {
    id: "utility-classes",
    num: "8",
    title: "Utility Classes ",
    club: true,
    kind: "exercises",
    desktopHeight: 458,
    mobileHeight: 488,
    description: "Learn utility classes in Java.",
    rows: [
      { num: "Exercise 38", name: "Word Counter", href: "/java/38-word-counter" },
      { num: "Exercise 39", name: "Is This Your Card?", href: null },
      { num: "Exercise 40", name: "Rocket", href: null },
      { num: "Exercise 41", name: "Bells", href: null },
      { num: "Exercise 42", name: "Coin Exchange", href: null },
    ],
  },
  {
    id: "final",
    num: null,
    title: "Final Project ",
    club: true,
    kind: "final",
    desktopHeight: 344,
    mobileHeight: 414,
  },
  {
    id: "certificate",
    num: null,
    title: "Course Certificate ",
    club: true,
    kind: "certificate",
    desktopHeight: 457,
    mobileHeight: 529,
  },
];

/** Index of the chapter that starts expanded on the source (Hello World). */
export const JAVA_DEFAULT_OPEN_CHAPTER = 0;

export const JAVA_HERO_AVATARS: { name: string; img: string; href: string }[] = [
  {
    name: "Jagadeeswar",
    img: "/sites/codedex/images/java/avatars/jagadeeswar.webp",
    href: "https://www.codedex.io/@Jagadeeswar",
  },
  {
    name: "noradillova",
    img: "/sites/codedex/images/java/avatars/noradillova.jpg",
    href: "https://www.codedex.io/@noradillova",
  },
  {
    name: "sri-gidugu",
    img: "/sites/codedex/images/java/avatars/sri-gidugu.webp",
    href: "https://www.codedex.io/@sri-gidugu",
  },
];

export const JAVA_BUILD_OPTIONS: { label: string; img: string }[] = [
  {
    label: "Create a Minecraft Mod with Java",
    img: "/sites/codedex/images/courses/projectPreviews/java/minecraft-mod.webp",
  },
  {
    label: "Create a Caesar Cipher with Java",
    img: "/sites/codedex/images/courses/projectPreviews/java/caesar-cipher.gif",
  },
  {
    label: "Set Up a GUI with Java",
    img: "/sites/codedex/images/courses/projectPreviews/java/gui.webp",
  },
];

export type JavaTrustedLogo = { src: string; className: string };

const TRUSTED_LOGO_ROW: JavaTrustedLogo[] = [
  { src: "/sites/codedex/images/org-logos/columbia-white.png", className: "white-logo stacked-logo" },
  { src: "/sites/codedex/images/org-logos/amd-logo.png", className: "white-logo" },
  { src: "/sites/codedex/images/org-logos/csta-white.webp", className: "white-logo" },
  { src: "/sites/codedex/images/org-logos/tesla-logo.png", className: "white-logo seal-logo" },
  { src: "/sites/codedex/images/org-logos/uber-eats-white.png", className: "white-logo" },
  { src: "/sites/codedex/images/org-logos/apple.png", className: "white-logo seal-logo" },
  { src: "/sites/codedex/images/org-logos/spotify-logo.png", className: "white-logo" },
  { src: "/sites/codedex/images/org-logos/MIT_logo.png", className: "white-logo stacked-logo" },
  { src: "/sites/codedex/images/org-logos/Deloitte_1.png", className: "white-logo" },
  { src: "/sites/codedex/images/org-logos/pinterest.png", className: "white-logo seal-logo" },
  { src: "/sites/codedex/images/org-logos/spacex.png", className: "white-logo" },
];

/** The marquee renders the 11-logo row twice for the seamless loop. */
export const JAVA_TRUSTED_LOGOS: JavaTrustedLogo[] = [...TRUSTED_LOGO_ROW, ...TRUSTED_LOGO_ROW];

export const JAVA_JOIN_IMAGE = "/sites/codedex/images/java/join-club.gif";

export const JAVA_JOIN_REASONS: { title: string; detail: string }[] = [
  {
    title: "Unlimited exercises and projects",
    detail: "Unlock our complete collection of courses and real-world projects.",
  },
  {
    title: "Get help from Code Mentors",
    detail: "Have your project code reviewed by human experts in the field.",
  },
  {
    title: "Earn a Certificate of Completion",
    detail: "Request official certificates for finishing courses.",
  },
];

export const JAVA_BADGES: string[] = [
  "hello-world",
  "variables",
  "control-flow",
  "loops",
  "arrays",
  "methods",
  "classes-and-objects",
  "utility-classes",
];

export type JavaProgressRow = { name: string; nums: string };

export const JAVA_PROGRESS_ROWS: JavaProgressRow[] = [
  { name: "Exercises", nums: "0 / 42" },
  { name: "Projects Completed", nums: "0 / 2" },
  { name: "XP Earned", nums: "0 / 445" },
];

export const JAVA_CHEAT_SHEETS: string[] = ["Unlock after Ch. 4", "Unlock after Ch. 8"];

export type JavaCheckpointProject = { title: string; img: string; slug: string };

export const JAVA_CHECKPOINT_PROJECTS: JavaCheckpointProject[] = [
  { title: "Adventure Game", img: "/sites/codedex/images/java/checkpoint/joystick.png", slug: "adventure-game" },
  { title: "Pet Simulator", img: "/sites/codedex/images/java/checkpoint/dog-face.png", slug: "pet-simulator" },
  { title: "Word Guesser Game", img: "/sites/codedex/images/java/checkpoint/memo.png", slug: "word-guesser-game" },
];

/** Where the "Ask me anything" Lumi button sends the learner on the source site. */
export const JAVA_LUMI_URL = "https://www.codedex.io/lumi/LvgmY1QO6EiHAFbJye1Y";

export const JAVA_CERT_IMAGE =
  "/sites/codedex/images/courses/certScreenshots/certificate-example-java.webp";

export const JAVA_LUMI_IMAGE = "/sites/codedex/images/lumi/lumi-levitate.webp";

export const JAVA_MOBILE_TABS = ["Chapters", "Progress", "Resources"] as const;
export type JavaMobileTab = (typeof JAVA_MOBILE_TABS)[number];
