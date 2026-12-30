// Course catalogue captured from the Cod?dex homepage (docs/research/codedex/states/courses-data.json).
// Original route paths are kept on each record; srcLink() points them at the live site.
export type Course = {
  href: string;
  title: string;
  description: string;
  img: string;
  level: "BEGINNER" | "INTERMEDIATE";
  certificate: boolean;
  isNew: boolean;
};

export const COURSE_CATEGORY_NAMES = ["Popular","AI","Web Development","Data Science","Computer Science","Game Development"] as const;
export type CourseCategory = (typeof COURSE_CATEGORY_NAMES)[number];

export const COURSE_CATEGORIES: Record<CourseCategory, Course[]> = {
  "Popular": [
    {"href":"/python","title":"Python","description":"Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python!","img":"/sites/codedex/images/courses/python-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/html","title":"HTML","description":"Create your first website with HTML, the building blocks of the web and dive into the world of web development.","img":"/sites/codedex/images/courses/html-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/css","title":"CSS","description":"Learn to use CSS selectors and properties to stylize your HTML pages with colors, fonts, sizing, layouts, and more!","img":"/sites/codedex/images/courses/css-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/javascript","title":"JavaScript","description":"Learn variables, loops, functions, and events to start building interactive web apps with the programming language of the web – JavaScript!","img":"/sites/codedex/images/courses/javascript-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/sql","title":"SQL","description":"Learn database basics, queries, calculations, and more to start managing and analyzing data like a pro.","img":"/sites/codedex/images/courses/sql-banner.webp","level":"BEGINNER","certificate":false,"isNew":false},
    {"href":"/gen-ai","title":"GenAI","description":"Look inside language models to see how they actually work. Then learn prompting, embeddings, and where AI gets things wrong.","img":"/sites/codedex/images/courses/gen-ai-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":true},
  ],
  "AI": [
    {"href":"/github-copilot","title":"GitHub Copilot","description":"Learn how to use GitHub Copilot, your AI pair programmer, which helps you write code faster and with less effort.","img":"/sites/codedex/images/courses/github-copilot-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/gen-ai","title":"GenAI","description":"Look inside language models to see how they actually work. Then learn prompting, embeddings, and where AI gets things wrong.","img":"/sites/codedex/images/courses/gen-ai-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":true},
    {"href":"/machine-learning","title":"Machine Learning","description":"Learn the fundamentals of machine learning and build models that can learn from data to make predictions.","img":"/sites/codedex/images/courses/machine-learning-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
  ],
  "Web Development": [
    {"href":"/html","title":"HTML","description":"Create your first website with HTML, the building blocks of the web and dive into the world of web development.","img":"/sites/codedex/images/courses/html-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/css","title":"CSS","description":"Learn to use CSS selectors and properties to stylize your HTML pages with colors, fonts, sizing, layouts, and more!","img":"/sites/codedex/images/courses/css-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/javascript","title":"JavaScript","description":"Learn variables, loops, functions, and events to start building interactive web apps with the programming language of the web – JavaScript!","img":"/sites/codedex/images/courses/javascript-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/react","title":"React","description":"Get introduced to React, an open-source JavaScript-based web development library originally created at Facebook. Learn to code React with Codédex -- for free!","img":"/sites/codedex/images/courses/react-banner.webp","level":"INTERMEDIATE","certificate":true,"isNew":false},
    {"href":"/git-github","title":"Git & GitHub","description":"Learn to use Git for version control, and GitHub to collaborate on projects, track code changes, and contribute to open-source projects.","img":"/sites/codedex/images/courses/git-github-banner.jpg","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/nodejs","title":"Node.js","description":"Combine JavaScript with the power of Node.js—unleash your full-stack potential with server-side programming & dynamic web applications!","img":"/sites/codedex/images/courses/nodejs-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
  ],
  "Data Science": [
    {"href":"/python","title":"Python","description":"Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python!","img":"/sites/codedex/images/courses/python-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/sql","title":"SQL","description":"Learn database basics, queries, calculations, and more to start managing and analyzing data like a pro.","img":"/sites/codedex/images/courses/sql-banner.webp","level":"BEGINNER","certificate":false,"isNew":false},
    {"href":"/numpy","title":"NumPy","description":"Learn the fundamentals of data manipulation using NumPy! Learn to code using NumPy with Codédex -- for free!","img":"/sites/codedex/images/courses/numpy-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/pandas","title":"Pandas","description":"Learn how to use Python's go-to library for data analysis, Pandas, to clean, organize, and analyze data with ease.","img":"/sites/codedex/images/courses/pandas-banner.webp","level":"BEGINNER","certificate":false,"isNew":false},
    {"href":"/machine-learning","title":"Machine Learning","description":"Learn the fundamentals of machine learning and build models that can learn from data to make predictions.","img":"/sites/codedex/images/courses/machine-learning-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/matplotlib","title":"Matplotlib","description":"Learn the powerful Python library for data visualization and create stunning plots, charts, and graphs, while transforming raw data into insightful visuals. Prereqs: Python, NumPy, Pandas","img":"/sites/codedex/images/courses/matplotlib-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
  ],
  "Computer Science": [
    {"href":"/cpp","title":"C++","description":"Learn C++ and master object-oriented programming and data structures!","img":"/sites/codedex/images/courses/cpp-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/java","title":"Java","description":"Master Java by exploring object-oriented programming and essential data structures, building skills to create efficient and scalable applications!","img":"/sites/codedex/images/courses/java-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/data-structures-and-algorithms","title":"Data Structures & Algorithms","description":"Learn fundamental concepts for organizing, storing, and processing data in Python to ace technical interviews, LeetCode problems, or a college DSA class!","img":"/sites/codedex/images/courses/data-structures-and-algorithms-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/command-line","title":"Command Line","description":"Learn to navigate and manipulate your computer filesystem with the command line! Master the command line with Codédex -- for free!","img":"/sites/codedex/images/courses/command-line-banner.webp","level":"BEGINNER","certificate":false,"isNew":false},
    {"href":"/sql","title":"SQL","description":"Learn database basics, queries, calculations, and more to start managing and analyzing data like a pro.","img":"/sites/codedex/images/courses/sql-banner.webp","level":"BEGINNER","certificate":false,"isNew":false},
    {"href":"/machine-learning","title":"Machine Learning","description":"Learn the fundamentals of machine learning and build models that can learn from data to make predictions.","img":"/sites/codedex/images/courses/machine-learning-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
  ],
  "Game Development": [
    {"href":"/lua","title":"Lua","description":"Learn programming fundamentals with Lua to kickstart your game development journey with Roblox Studio and Lua frameworks in this fast-paced course.","img":"/sites/codedex/images/courses/lua-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/phaser","title":"Phaser","description":"Phaser is a powerful HTML5 game framework for creating 2D games on the web. This course will guide you through the fundamentals of game dev, from setting up your environment to creating interactive game mechanics.","img":"/sites/codedex/images/courses/phaser-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
    {"href":"/cpp","title":"C++","description":"Learn C++ and master object-oriented programming and data structures!","img":"/sites/codedex/images/courses/cpp-banner.webp","level":"BEGINNER","certificate":true,"isNew":false},
    {"href":"/p5js","title":"p5.js","description":"P5.js is a JavaScript library that makes coding accessible for artists, designers, and beginners.","img":"/sites/codedex/images/courses/p5-banner.webp","level":"INTERMEDIATE","certificate":false,"isNew":false},
  ],
};

const unique = new Map<string, Course>();
for (const cat of COURSE_CATEGORY_NAMES) {
  for (const course of COURSE_CATEGORIES[cat]) {
    if (!unique.has(course.href)) unique.set(course.href, course);
  }
}

export const ALL_COURSES: Course[] = Array.from(unique.values());

export const SEARCH_POPULAR_COURSES: Course[] = COURSE_CATEGORIES.Popular.slice(0, 3);

export type SearchPerson = {
  name: string;
  username: string;
  href: string;
  avatar: string;
};

export const SEARCH_PEOPLE: SearchPerson[] = [
  { name: "palchi", username: "@palchhin", href: "/@palchhin", avatar: "/sites/codedex/images/avatars/palchhin.webp" },
  { name: "Sonny Li", username: "@sonny", href: "/@sonny", avatar: "/sites/codedex/images/avatars/sonny.gif" },
  { name: "Eric Wynn Romere", username: "@intelagense", href: "/@intelagense", avatar: "/sites/codedex/images/avatars/intelagense.webp" },
];

export type LinkItem = { label: string; href: string; club?: boolean };

/* ---------- header navigation (captured from the live dropdowns) ---------- */

export const RECOMMENDED_COURSES: { title: string; description: string; href: string; img: string }[] = [
  {
    title: "Python",
    description: "Learn the basics of programming with beginner-friendly exercises.",
    href: "/python",
    img: "/sites/codedex/images/courses/nav-paython-image.png",
  },
  {
    title: "SQL",
    description: "Learn to store, query, and manage data in relational databases.",
    href: "/sql",
    img: "/sites/codedex/images/courses/sql-banner.webp",
  },
];

export type LearnTrack = {
  title: string;
  links: LinkItem[];
  extra?: { title: string; links: LinkItem[] }[];
};

export const LEARN_TRACKS: LearnTrack[] = [
  {
    title: "DATA SCIENCE",
    links: [
      { label: "Python", href: "/python" },
      { label: "Intermediate Python", href: "/intermediate-python", club: true },
      { label: "NumPy", href: "/numpy" },
      { label: "SQL", href: "/sql" },
      { label: "GenAI", href: "/gen-ai" },
      { label: "Pandas", href: "/pandas" },
      { label: "Matplotlib", href: "/matplotlib" },
      { label: "Machine Learning", href: "/machine-learning", club: true },
    ],
  },
  {
    title: "WEB DEVELOPMENT",
    links: [
      { label: "HTML", href: "/html" },
      { label: "CSS", href: "/css" },
      { label: "JavaScript", href: "/javascript" },
      { label: "Intermediate JavaScript", href: "/intermediate-javascript", club: true },
      { label: "React", href: "/react" },
      { label: "Node.js", href: "/nodejs", club: true },
      { label: "p5.js", href: "/p5js" },
    ],
  },
  {
    title: "TOOLS",
    links: [
      { label: "Command Line", href: "/command-line" },
      { label: "Git & GitHub", href: "/git-github" },
      { label: "GitHub Copilot", href: "/github-copilot" },
      { label: "UI/UX Design", href: "/ui-ux-design" },
    ],
    extra: [
      {
        title: "Computer Science",
        links: [
          { label: "C++", href: "/cpp" },
          { label: "C#", href: "/c-sharp" },
          { label: "Java", href: "/java" },
          { label: "Intermediate Java", href: "/intermediate-java", club: true },
          { label: "Data Structures & Algorithms", href: "/data-structures-and-algorithms", club: true },
        ],
      },
      {
        title: "GAME DEVELOPMENT",
        links: [
          { label: "Phaser", href: "/phaser" },
          { label: "Lua", href: "/lua" },
        ],
      },
    ],
  },
];

export const PRACTICE_LINKS: LinkItem[] = [
  { label: "Challenge Packs", href: "/challenges" },
  { label: "Project Tutorials", href: "/projects" },
  { label: "Lumi Bot ⋆˙⟡", href: "/lumi" },
];

export const COMMUNITY_LINKS: LinkItem[] = [
  { label: "Home", href: "/community" },
  { label: "Leaderboard", href: "/community/leaderboards" },
  { label: "Project Showcase", href: "/community/project-showcase" },
  { label: "Monthly Challenge", href: "/community/monthly-challenge" },
  { label: "#30NitesOfCode", href: "/community/30-nites-of-code" },
  { label: "Worlds", href: "/worlds" },
  { label: "Blog", href: "/blog" },
];

export const MOBILE_LEARN_LINKS: LinkItem[] = [
  { label: "All Courses", href: "/courses" },
  { label: "Python", href: "/python" },
  { label: "Intermediate Python", href: "/intermediate-python" },
  { label: "NumPy", href: "/numpy" },
  { label: "SQL", href: "/sql" },
  { label: "HTML", href: "/html" },
  { label: "CSS", href: "/css" },
  { label: "JavaScript", href: "/javascript" },
  { label: "Intermediate JavaScript", href: "/intermediate-javascript" },
  { label: "React", href: "/react" },
  { label: "Command Line", href: "/command-line" },
  { label: "Git & GitHub", href: "/git-github" },
  { label: "p5.js", href: "/p5js" },
  { label: "GenAI", href: "/gen-ai" },
  { label: "C++", href: "/cpp" },
  { label: "C#", href: "/c-sharp" },
  { label: "Java", href: "/java" },
  { label: "Intermediate Java", href: "/intermediate-java" },
  { label: "Node.js", href: "/nodejs" },
  { label: "Data Structures & Algorithms", href: "/data-structures-and-algorithms" },
  { label: "Phaser", href: "/phaser" },
  { label: "Pandas", href: "/pandas" },
  { label: "Machine Learning", href: "/machine-learning" },
  { label: "GitHub Copilot", href: "/github-copilot" },
  { label: "Lua", href: "/lua" },
  { label: "Matplotlib", href: "/matplotlib" },
  { label: "UI/UX Design", href: "/ui-ux-design" },
];

/* ---------- footer (source markup order) ---------- */

export type FooterColumn = { title: string; className: string; links: LinkItem[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "COMPANY",
    className: "sc-c1f86b5f-0 cKyRBe",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Shop", href: "https://codedex.myshopify.com/" },
      { label: "Community", href: "/community" },
      {
        label: "Help Center",
        href: "https://codedex.notion.site/Welcome-to-the-Cod-dex-Help-Center-c8afe2966ea9490d9377bce826d22eb7",
      },
      { label: "Pricing", href: "/pricing" },
      { label: "CodeCampus", href: "/codecampus" },
      { label: "For Schools", href: "/educators" },
      { label: "For Teams", href: "https://forms.gle/Dte8YHwQqRmFpz7Y9" },
    ],
  },
  {
    title: "PRACTICE",
    className: "sc-c1f86b5f-0 cKyRBe",
    links: [
      { label: "Challenges", href: "/challenges" },
      { label: "Projects", href: "/projects" },
      { label: "#30NitesOfCode", href: "/30-nites-of-code" },
    ],
  },
  {
    title: "Learn",
    className: "sc-c1f86b5f-0 cKyRBe",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Python", href: "/python" },
      { label: "Intermediate Python", href: "/intermediate-python" },
      { label: "NumPy", href: "/numpy" },
      { label: "SQL", href: "/sql" },
      { label: "GenAI", href: "/gen-ai" },
      { label: "Pandas", href: "/pandas" },
      { label: "Matplotlib", href: "/matplotlib" },
      { label: "Machine Learning", href: "/machine-learning" },
      { label: "HTML", href: "/html" },
      { label: "CSS", href: "/css" },
      { label: "JavaScript", href: "/javascript" },
      { label: "Intermediate JavaScript", href: "/intermediate-javascript" },
    ],
  },
  {
    title: "",
    className: "sc-c1f86b5f-0 ftnVJZ",
    links: [
      { label: "React", href: "/react" },
      { label: "Node.js", href: "/nodejs" },
      { label: "p5.js", href: "/p5js" },
      { label: "Command Line", href: "/command-line" },
      { label: "Git & GitHub", href: "/git-github" },
      { label: "GitHub Copilot", href: "/github-copilot" },
      { label: "C++", href: "/cpp" },
      { label: "C#", href: "/c-sharp" },
      { label: "Java", href: "/java" },
      { label: "Data Structures & Algorithms", href: "/data-structures-and-algorithms" },
      { label: "Phaser", href: "/phaser" },
      { label: "Lua", href: "/lua" },
      { label: "UI/UX Design", href: "/ui-ux-design" },
    ],
  },
];

/* ---------- project showcase carousel ---------- */

export type PortfolioProject = {
  title: string;
  href: string;
  creator: string;
  creatorHref: string;
  video: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Photobooth App",
    href: "/community/project-showcase/t8m1ofGLScWFBsyVCwFp",
    creator: "@Amayl",
    creatorHref: "/@Amayl",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase1.mp4",
  },
  {
    title: "Cute Piano",
    href: "/community/project-showcase/EW1SNKsEdPPir2MFWgCi",
    creator: "@Codebyderkaoui",
    creatorHref: "/@Codebyderkaoui",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase2.mp4",
  },
  {
    title: "Custom Linktree",
    href: "/community/project-showcase/pTLNIMwvLFasJyVfgZvA",
    creator: "@palchhin",
    creatorHref: "/@palchhin",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase3.mp4",
  },
  {
    title: "SansaPet",
    href: "/community/project-showcase/z6ZourKJiwau2Ejfc2Lb",
    creator: "@Angieta",
    creatorHref: "/@Angieta",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase4.mp4",
  },
  {
    title: "Mini Retro Games",
    href: "/community/project-showcase/xZp7CeThHCT0c76Or0rk",
    creator: "@Saipriyank",
    creatorHref: "/@Saipriyank",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase5.mp4",
  },
  {
    title: "Minesweepers Dupe",
    href: "/community/project-showcase/YZxxGgzCyQMiTuJ9yX3k",
    creator: "@vickydavinci",
    creatorHref: "/@vickydavinci",
    video: "/sites/codedex/video/homepage/portfolio-projects/project-showcase6.mp4",
  },
];

export const CODEDEX_ORIGIN = "https://www.codedex.io";

/** Routes that exist inside this local React app and must not leave to codedex.io. */
export function isLocalPath(path: string): boolean {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return false;
  return (
    path === "/" ||
    path === "/codedex" ||
    path === "/home" ||
    path === "/signup" ||
    path === "/login" ||
    path === "/campus" ||
    path === "/codecampus" ||
    path === "/java" ||
    path.startsWith("/java/")
  );
}

/** Source routes are kept on the records; routes outside the local app open on codedex.io. */
export function srcLink(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  if (path === "/") return "/codedex";
  if (isLocalPath(path)) return path;
  return `${CODEDEX_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch {
      /* clipboard unavailable */
    }
    document.body.removeChild(area);
  }
}
