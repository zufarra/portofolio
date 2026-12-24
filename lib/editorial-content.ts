import {
  achievements as sourceAchievements,
  community,
  education,
  experience,
  otherOrganizations,
  profile as sourceProfile,
  projects as sourceProjects,
} from "./portfolio";

/** Owner-supplied, public-safe documentation (optimized into /public/docs by scripts/optimize-docs.mjs). */
export type PortfolioMedia = {
  src: string;
  thumb?: string;
  alt: string;
  caption?: string;
  /** "browser" draws a small browser window; "phone" renders a tall mobile screen showcase frame. */
  frame?: "photo" | "browser" | "phone";
  /** Short name shown under the image in slides. */
  title?: string;
  /** Optional CSS object-position override for cropped thumbnails (e.g. "center 85%"). */
  position?: string;
  width?: number;
  height?: number;
};
export type PortfolioLink = { label: string; url: string };
export type Technology = { name: string; usage?: string; icon?: string };
export type ProjectFact = { value: string; label: string };
export type QuantifiedStat = {
  value: string;
  label: string;
  detail: string;
  accent?: boolean;
};
export type ProjectCaseStudy = {
  subtitle: string;
  info: { label: string; value: string }[];
  heroMedia?: PortfolioMedia;
  background: {
    heading: string;
    intro: string[];
    challengesIntro?: string;
    statsBadge?: string;
    stats?: QuantifiedStat[];
    challenges?: { title: string; detail: string }[];
    closing: string;
  };
  solution: {
    kicker?: string;
    heading: string;
    intro: string[];
    youtube?: { videoId: string; title: string; caption: string };
    capabilitiesHeading?: string;
    capabilities: { title: string; detail: string }[];
    screens?: PortfolioMedia[];
    stepsHeading?: string;
    approachIntro?: string[];
    steps?: { title: string; detail: string }[];
    architecture?: string;
  };
  roleSection: {
    heading: string;
    intro: string;
    groups: { title: string; bullets: string[] }[];
  };
  outcome: {
    heading: string;
    intro: string;
    introParagraphs?: string[];
    resultsHeading?: string;
    metrics?: QuantifiedStat[];
    highlights?: { title: string; detail: string }[];
    afterResults?: string[];
    takeaways: string[];
  };
  contributors: {
    photo?: PortfolioMedia;
    members: { name: string; role?: string }[];
  };
};

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  initials: string;
  summary: string;
  period: string;
  category: string;
  projectType: string;
  featured: boolean;
  hasCaseStudy: boolean;
  tone: "leaf" | "sky" | "sun" | "plum";
  cover?: PortfolioMedia;
  background?: string;
  problem?: string;
  objectives?: string[];
  role?: string;
  teamSize?: number;
  teamDescription?: string;
  contributions: string[];
  implementation?: string[];
  technologies: Technology[];
  facts?: ProjectFact[];
  outcomes?: string[];
  contextNote?: string;
  gallery: PortfolioMedia[];
  links: PortfolioLink[];
  caseStudy?: ProjectCaseStudy;
};

export type ExperienceCategory = "work" | "organization" | "volunteering";
export type ExperienceLogo = {
  src: string;
  alt: string;
  bg?: string;
  fit?: "contain" | "cover";
};
export type ExperienceSubRole = {
  title: string;
  period: string;
  overview: string;
  heading: string;
  items: ({ title?: string; detail: string })[];
};

export type PortfolioExperience = {
  id: string;
  organization: string;
  title: string;
  period: string;
  location?: string;
  category: ExperienceCategory;
  badge?: string;
  logo?: ExperienceLogo;
  summary?: string;
  cardItems?: string[];
  overview?: string;
  highlights?: string[];
  keyHighlights?: QuantifiedStat[];
  subRoles?: ExperienceSubRole[];
  background?: string;
  contributions?: { title: string; detail: string }[];
  contributionsTitle?: string;
  responsibilities: string[];
  technologies?: Technology[];
  technologiesTitle?: string;
  researchAreas?: string[];
  researchAreasTitle?: string;
  teamDescription?: string;
  outcomes?: string[];
  images: PortfolioMedia[];
  links: PortfolioLink[];
};

export type PortfolioAchievement = {
  id: string;
  title: string;
  event: string;
  organizer?: string;
  year: string;
  category: string;
  tier?: "award" | "prestige" | "finalist";
  highlight?: boolean;
  description?: string;
  team?: string;
  role?: string;
  evidence: PortfolioMedia[];
  links: PortfolioLink[];
};

const doc = (
  key: string,
  index: number,
  alt: string,
  caption: string,
  size: [number, number],
  frame: PortfolioMedia["frame"] = "photo",
): PortfolioMedia => ({
  src: `/docs/${key}/${index}.webp`,
  thumb: `/docs/${key}/${index}-sm.webp`,
  alt,
  caption,
  frame,
  width: size[0],
  height: size[1],
});

/** Shown under each app screen in the project slides, by image folder and number. */
const screenTitles: Record<string, Record<number, string>> = {
  "excel-generator": { 4: "Landing Page", 5: "Service Overview", 6: "File Upload & Schema", 7: "AI Reasoning Steps", 8: "Result & Download", 9: "Chat Refinement" },
  "codex-hackathon": { 3: "Workplace Health Overview", 4: "Employee Monitoring", 5: "Camera Hub", 6: "Recording Archive" },
  "udehnih": { 3: "Course Catalog", 4: "Course Details", 5: "My Courses", 6: "Tutor Registration", 7: "My Reviews", 8: "My Reports", 9: "Staff Report Dashboard" },
  "sobat-tani": { 2: "Daily Dashboard", 3: "Untung Tani", 4: "Commodity Price Trend", 5: "Plant Health Result", 6: "Info Tani", 7: "Profile & Help" },
  "si-kecil": { 2: "Login", 3: "Child Dashboard", 4: "Courses", 5: "Quiz List", 6: "Quiz Question", 7: "Puzzle Pintar", 8: "Student Reports" },
  "sovita-mobile": { 3: "Welcome", 4: "Home", 5: "Product Details", 6: "Product Reviews", 7: "Add a Review", 8: "Shopping Cart", 9: "Wishlist", 10: "Discussion Forum", 11: "Promotions", 2: "User Profile" },
};

const withScreenTitles = (items: PortfolioMedia[]) =>
  items.map((item): PortfolioMedia => {
    const [, folder, number] = item.src.match(/^\/docs\/([\w-]+)\/(\d+)\.webp$/) ?? [];
    return { ...item, title: screenTitles[folder]?.[Number(number)] };
  });

const introduction =
  "I build software products, explore AI-driven solutions, and tackle cybersecurity challenges. Currently a final-year Computer Science student at Universitas Indonesia.";

export const profile = {
  ...sourceProfile,
  headline: "Software Engineer · Product Development · Cybersecurity · AI & Data Science",
  introduction,
  description: introduction,
};
export { education };

const technology = (name: string, usage?: string, icon?: string): Technology => ({
  name,
  usage,
  icon,
});

const projectDetails: Record<string, Partial<PortfolioProject>> = {
  "excel-generator": {
    initials: "EG",
    tone: "leaf",
    category: "Web application",
    summary:
      "An AI-assisted web application that transforms information from various document formats into structured Excel and CSV files through natural-language instructions.",
    role: "Scrum Master & Software Engineer",
    teamSize: 7,
    cover: doc(
      "excel-generator",
      2,
      "Excel Generator project banner showcasing AI-Powered Document Automation on a laptop",
      "",
      [1800, 1013],
    ),
    gallery: [
      doc("excel-generator", 4, "Excel Generator landing page hero banner", "", [775, 478], "browser"),
      doc("excel-generator", 5, "Excel Generator service features overview", "", [777, 488], "browser"),
      doc("excel-generator", 6, "Excel Generator file upload and schema selection interface", "", [893, 623], "browser"),
      doc("excel-generator", 7, "Excel Generator AI extraction and processing workflow", "", [893, 623], "browser"),
      doc("excel-generator", 8, "Excel Generator output ready view with CSV and Excel download buttons", "", [890, 623], "browser"),
      doc("excel-generator", 9, "Excel Generator chat-based prompt refinement for customizing spreadsheet output", "", [896, 623], "browser"),
      doc("excel-generator", 1, "The Excel Generator team holding the project poster", "", [1600, 1066]),
    ],
    technologies: [
      technology("Django REST Framework", "Backend APIs, export workflows, and session history.", "django"),
      technology("Next.js", "Web interface, export, and download experience.", "nextdotjs"),
      technology("TypeScript", "Frontend implementation.", "typescript"),
      technology("Python", "Backend services, document processing, and file generation.", "python"),
    ],
    caseStudy: {
      subtitle: "Transforming Unstructured Documents into Structured, Import-Ready Spreadsheets",
      info: [
        { label: "Organization", value: "Equitek" },
        { label: "Project Type", value: "Academic Project — PPL" },
        { label: "Period", value: "February – June 2026" },
        { label: "Role", value: "Scrum Master & Software Engineer" },
        { label: "Team Size", value: "7 Members" },
        { label: "Tech Stack", value: "Django REST Framework, Next.js, TypeScript, Python" },
      ],
      background: {
        heading: "Enterprise systems need structured data, but source documents rarely come ready for import",
        intro: [
          "In many business workflows, spreadsheets serve as an essential input for enterprise systems. These systems typically require predefined templates with specific columns, field names, data types, and formatting rules.",
          "However, the information needed often comes from various sources, including PDFs, text files, images, and existing spreadsheets. Their structures are rarely consistent, requiring users to manually extract, clean, reorganize, and map information before it can be imported.",
        ],
        challengesIntro: "This creates several operational challenges:",
        challenges: [
          {
            title: "Fragmented Input Formats",
            detail: "Information comes from documents with different layouts and structures.",
          },
          {
            title: "Inconsistent Data",
            detail: "Required fields may be missing, misplaced, or represented differently.",
          },
          {
            title: "Repetitive Preparation",
            detail: "Manual extraction and data mapping make the process time-consuming.",
          },
          {
            title: "Formatting Errors",
            detail: "Incorrect structures can lead to unsuccessful data imports.",
          },
        ],
        closing:
          "The core challenge was to simplify document-to-spreadsheet transformation while allowing users to define their own target structures without manually reconstructing the data.",
      },
      solution: {
        heading: "An AI-assisted workflow for automated document transformation",
        intro: [
          "Excel Generator addresses this challenge by bringing document uploads, schema customization, AI-powered extraction, and spreadsheet generation into a single web application.",
          "Instead of manually reorganizing information, users can upload source documents and describe their desired spreadsheet structure through a chat-based interface. The system then processes the information using an LLM-powered extraction workflow and generates standardized Excel or CSV files.",
        ],
        youtube: {
          videoId: "0-3S-WvpurU",
          title: "Excel Generator demo video",
          caption: "Walkthrough of Excel Generator transforming unstructured documents into structured spreadsheets.",
        },
        capabilities: [
          {
            title: "Multi-Format Upload",
            detail: "Accepts PDF, TXT, PNG, and XLSX source files.",
          },
          {
            title: "Chat-Based Customization",
            detail: "Allows users to describe target columns, structures, and mapping rules using natural language.",
          },
          {
            title: "LLM-Powered Transformation",
            detail: "Uses sequential, multi-call inference to extract information based on the requested structure.",
          },
          {
            title: "Structured File Generation",
            detail: "Produces standardized .xlsx and .csv outputs.",
          },
          {
            title: "Session History",
            detail: "Maintains previous extraction sessions and references to generated files for retrieval.",
          },
        ],
        screens: withScreenTitles([
          doc("excel-generator", 4, "Excel Generator landing page hero banner", "", [775, 478], "browser"),
          doc("excel-generator", 5, "Excel Generator service features overview", "", [777, 488], "browser"),
          doc("excel-generator", 6, "Excel Generator file upload and schema selection interface", "", [893, 623], "browser"),
          doc("excel-generator", 7, "Excel Generator AI extraction and processing workflow", "", [893, 623], "browser"),
          doc("excel-generator", 8, "Excel Generator output ready view with CSV and Excel download buttons", "", [890, 623], "browser"),
          doc("excel-generator", 9, "Excel Generator chat-based prompt refinement for customizing spreadsheet output", "", [896, 623], "browser"),
        ]),
        steps: [
          { title: "Upload Input", detail: "Users provide source documents in supported formats." },
          {
            title: "Define Target Structure",
            detail: "Users describe the desired columns and mapping rules through the chat interface.",
          },
          {
            title: "AI-Powered Transformation",
            detail: "The processing workflow extracts and organizes relevant information using LLM inference.",
          },
          {
            title: "Download Output",
            detail: "The system generates structured Excel or CSV files for downstream use.",
          },
        ],
        architecture:
          "The application separates the frontend experience from backend processing and file management. The frontend handles user interaction, while Django REST APIs support application workflows and export/download functionality. The processing architecture connects document parsing, LLM inference, Excel generation, and file storage.",
      },
      roleSection: {
        heading: "Scrum Master & Software Engineer",
        intro:
          "I contributed to both the application's implementation and the team's development process, with a primary engineering focus on backend APIs, export functionality, and code quality.",
        groups: [
          {
            title: "Backend Development",
            bullets: [
              "Developed Django REST APIs supporting the application's export and download workflows.",
              "Implemented session history and database references to stored Excel/CSV files, allowing users to retrieve previously generated outputs without repeating the export-generation process.",
            ],
          },
          {
            title: "Frontend Development",
            bullets: [
              "Built Next.js export and download features, integrating the user-facing workflow with backend APIs.",
              "Connected generated file references with the application's download experience.",
            ],
          },
          {
            title: "Testing & Code Quality",
            bullets: [
              "Achieved 100% line and branch coverage across my personally implemented Django modules using Django TestCase.",
              "Exceeded the project's 90% SonarQube coverage requirement for those modules before merging.",
            ],
          },
          {
            title: "Code Review",
            bullets: [
              "Reviewed 36 pull requests, focusing on algorithmic efficiency, frontend performance, and maintainability.",
              "Most review recommendations were adopted by the team.",
            ],
          },
          {
            title: "Team Coordination",
            bullets: [
              "Coordinated a seven-member Agile team across four development sprints.",
              "Monitored task progress, aligned team execution, and coordinated client User Acceptance Testing (UAT).",
              "Managed bug resolution, retesting, and regression testing throughout the development process.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Delivering a collaborative, AI-assisted document transformation application",
        intro:
          "The project delivered a web application that brings document ingestion, natural-language mapping, AI-assisted extraction, spreadsheet generation, and session history into one workflow.",
        highlights: [
          { title: "100% Sprint Completion", detail: "across four Agile sprints." },
          { title: "100% Line & Branch Coverage", detail: "across my personally implemented Django modules." },
          { title: "36 Pull Requests Reviewed", detail: "to improve code quality and maintainability." },
          {
            title: "Reusable File Retrieval",
            detail:
              "through session history and database references, avoiding redundant export processing for subsequent downloads.",
          },
        ],
        takeaways: [
          "This project strengthened my understanding of building full-stack applications that integrate AI-powered processing into practical business workflows.",
          "Beyond connecting an LLM API, I learned the importance of designing reliable backend workflows, managing generated files, maintaining data references, and ensuring implementation quality through automated testing and code reviews.",
          "It also strengthened my ability to balance hands-on software development with team coordination, technical collaboration, and iterative delivery.",
        ],
      },
      contributors: {
        photo: doc(
          "excel-generator",
          1,
          "The Excel Generator team holding the project poster",
          "",
          [1600, 1066],
        ),
        members: [
          { name: "Zufar Romli Amri", role: "Scrum Master & Developer" },
          { name: "Steven Setiawan", role: "Product Owner & Developer" },
          { name: "Siti Shofi Nadhifa", role: "Developer" },
          { name: "Arisha Shaista Aurelya", role: "Developer" },
          { name: "Belva Ghani Abhinaya", role: "Developer" },
          { name: "Mirfak Naufal Pratama Putra", role: "Developer" },
          { name: "Nayla Farah Nida", role: "Developer" },
        ],
      },
    },
  },
  "sobat-tani": {
    initials: "ST",
    tone: "leaf",
    category: "UI/UX Case Study",
    summary:
      "A user-centered smart agriculture application concept designed to help farmers make better decisions throughout the farming process, from crop planning and plant care to market insights and agricultural resources.",
    role: "UX Researcher & Product Designer",
    cover: doc(
      "sobat-tani",
      1,
      "Sobat Tani mobile application showcase with daily dashboard, commodity price trends, and plant health detection screens",
      "",
      [1800, 1013],
    ),
    gallery: [
      { src: "/docs/sobat-tani/2.webp", alt: "Sobat Tani Beranda screen featuring daily weather dashboard, crop planning, and notifications", frame: "phone", width: 430, height: 1240 },
      { src: "/docs/sobat-tani/3.webp", alt: "Sobat Tani Untung Tani screen showing farming calculator, WhatsApp community, commodity price trends, and market recommendations", frame: "phone", width: 430, height: 1183 },
      { src: "/docs/sobat-tani/4.webp", alt: "Sobat Tani commodity price trend detail screen with interactive chart and price statistics", frame: "phone", width: 430, height: 1235 },
      { src: "/docs/sobat-tani/5.webp", alt: "Sobat Tani Deteksi Pintar AI plant health diagnosis screen with preventive recommendations", frame: "phone", width: 430, height: 932 },
      { src: "/docs/sobat-tani/6.webp", alt: "Sobat Tani Info Tani screen with partnership banners, agricultural articles, and educational videos", frame: "phone", width: 430, height: 1398 },
      { src: "/docs/sobat-tani/7.webp", alt: "Sobat Tani Profil and Bantuan screen with farmer preferences, location, and nearest agricultural contacts", frame: "phone", width: 430, height: 1034 },
    ],
    technologies: [
      technology("Figma", "Low-fidelity and high-fidelity prototyping and design system.", "figma"),
      technology("UX Research", "Stakeholder interviews, farmer survey, personas, and usability evaluation."),
      technology("Design Thinking", "Empathize, Define, Ideate, Prototype, and Test workflow."),
    ],
    caseStudy: {
      subtitle: "Designing a Smarter Agriculture Experience for Indonesian Farmers",
      info: [],
      background: {
        heading: "Helping farmers navigate production, plant health, and market uncertainty",
        intro: [
          "Farmers face various challenges throughout their agricultural activities, including unpredictable weather, plant diseases, fluctuating market prices, and limited access to relevant agricultural information. These challenges can affect both farming productivity and income.",
          "To better understand these issues, our team conducted interviews with agricultural stakeholders and a survey involving 23 farmers.",
        ],
        challengesIntro: "The research revealed several key findings:",
        statsBadge: "Survey Findings · 23 Farmers",
        stats: [
          {
            value: "100%",
            label: "Unpredictable Weather",
            detail: "of respondents had experienced difficulties caused by unpredictable weather conditions.",
            accent: true,
          },
          {
            value: "95.7%",
            label: "Plant Disease Identification",
            detail: "had experienced difficulties identifying plant diseases or pests.",
            accent: true,
          },
          {
            value: "52.2%",
            label: "Limited Market Awareness",
            detail: "did not regularly monitor market prices before planting or harvesting.",
          },
          {
            value: "95.7%",
            label: "Limited Agricultural Education",
            detail: "reported that insufficient agricultural education affected their farming outcomes.",
          },
        ],
        closing:
          "The challenge was to design an accessible digital solution that brings relevant agricultural information and practical decision-making support into one platform without overwhelming users with complex interactions.",
      },
      solution: {
        kicker: "02. Solution & approach",
        heading: "A unified smart agriculture companion designed around farmers' daily needs",
        intro: [
          "We designed Sobat Tani, a mobile application prototype that brings essential agricultural information, intelligent recommendations, and farmer support services into a single platform.",
        ],
        capabilitiesHeading: "Five Core Features",
        capabilities: [
          {
            title: "Tanam Pintar",
            detail:
              "Provides weather information and AI-assisted crop planning to help farmers make informed planting and maintenance decisions.",
          },
          {
            title: "Untung Tani",
            detail:
              "Offers a farming calculator, commodity price trends, market recommendations, and access to a farmer community for promotion and consultation.",
          },
          {
            title: "Deteksi Pintar",
            detail:
              "Enables image-based plant disease detection with AI-generated explanations and recommended preventive actions.",
          },
          {
            title: "Info Tani",
            detail:
              "Provides agricultural articles, educational videos, and partnership information supported by AI-generated summaries.",
          },
          {
            title: "Profil & Bantuan",
            detail:
              "Provides access to agricultural offices, extension workers, and farmer groups for additional assistance.",
          },
        ],
        screens: withScreenTitles([
          { src: "/docs/sobat-tani/2.webp", alt: "Sobat Tani Beranda screen featuring daily weather dashboard, crop planning, and notifications", frame: "phone", width: 430, height: 1240 },
          { src: "/docs/sobat-tani/3.webp", alt: "Sobat Tani Untung Tani screen showing farming calculator, WhatsApp community, commodity price trends, and market recommendations", frame: "phone", width: 430, height: 1183 },
          { src: "/docs/sobat-tani/4.webp", alt: "Sobat Tani commodity price trend detail screen with interactive chart and price statistics", frame: "phone", width: 430, height: 1235 },
          { src: "/docs/sobat-tani/5.webp", alt: "Sobat Tani Deteksi Pintar AI plant health diagnosis screen with preventive recommendations", frame: "phone", width: 430, height: 932 },
          { src: "/docs/sobat-tani/6.webp", alt: "Sobat Tani Info Tani screen with partnership banners, agricultural articles, and educational videos", frame: "phone", width: 430, height: 1398 },
          { src: "/docs/sobat-tani/7.webp", alt: "Sobat Tani Profil and Bantuan screen with farmer preferences, location, and nearest agricultural contacts", frame: "phone", width: 430, height: 1034 },
        ]),
        stepsHeading: "Design Approach",
        approachIntro: [
          "We applied the Design Thinking methodology through five stages: Empathize, Define, Ideate, Prototype, and Test.",
          "Research findings were translated into user personas, user journey maps, and product requirements before moving into low-fidelity and high-fidelity prototyping using Figma. The resulting prototype was then evaluated through usability testing with potential farmer users.",
        ],
        steps: [
          { title: "Empathize", detail: "Interviewed agricultural stakeholders and surveyed 23 farmers." },
          { title: "Define", detail: "Synthesized pain points into problem statements, personas, and journey maps." },
          { title: "Ideate", detail: "Structured five core features and accessible information architecture." },
          { title: "Prototype", detail: "Built low-fidelity and high-fidelity interactive prototypes and a design system in Figma." },
          { title: "Test", detail: "Evaluated with task-based usability testing and System Usability Scale (SUS) feedback." },
        ],
      },
      roleSection: {
        heading: "UX Researcher & Product Designer",
        intro:
          "I contributed to the user research and product design process, translating farmers' needs and challenges into structured product requirements and user-centered interfaces.",
        groups: [
          {
            title: "User Research",
            bullets: [
              "Gathered and synthesized user insights to identify challenges in agricultural production, distribution, and access to information.",
              "Translated research findings into problem statements, user personas, and user journey maps to guide product decisions.",
            ],
          },
          {
            title: "Product Design",
            bullets: [
              "Designed user flows, information architecture, and interface concepts for the application's core features.",
              "Developed low-fidelity and high-fidelity prototypes in Figma.",
              "Contributed to building a dedicated design system tailored to the application's target users.",
            ],
          },
          {
            title: "Usability Evaluation",
            bullets: [
              "Participated in usability testing with potential farmer users.",
              "Translated user feedback into design improvements, focusing on interface clarity, information presentation, and navigation.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Evaluating a farmer-centered design through usability testing",
        intro:
          "The project resulted in a high-fidelity mobile application prototype covering five major areas of agricultural support.",
        introParagraphs: [
          "The prototype underwent task-based usability testing with three potential farmer users and a System Usability Scale (SUS) evaluation involving 11 respondents.",
        ],
        resultsHeading: "Key Results",
        metrics: [
          {
            value: "82.27",
            label: "Average SUS Score",
            detail: "across 11 respondents.",
            accent: true,
          },
          {
            value: "3",
            label: "Farmer Users",
            detail: "involved in task-based usability testing.",
          },
          {
            value: "5",
            label: "Core Features",
            detail: "designed to support farming activities, market decisions, plant health, and agricultural information.",
          },
        ],
        afterResults: [
          "User feedback informed several design improvements, including clearer recommendations, more detailed market information, improved interface readability, and more accessible navigation.",
        ],
        takeaways: [
          "This project strengthened my understanding of user-centered product design, particularly the importance of translating real-world user challenges into practical digital experiences.",
          "It also highlighted that designing for accessibility goes beyond visual simplicity. Information must be relevant, understandable, and presented in a way that supports users with different levels of digital literacy.",
        ],
      },
      contributors: {
        members: [
          { name: "Zufar Romli Amri" },
          { name: "Akhdan Taufiq Syofyan" },
          { name: "Muhathir Muhammad Radian Oki" },
        ],
      },
    },
  },
  "si-kecil": {
    initials: "SK",
    tone: "sky",
    category: "UI/UX Case Study",
    summary:
      "A user-centered mobile application prototype designed to make early childhood learning more engaging while helping parents and teachers monitor children's learning progress through an integrated platform.",
    role: "UX Researcher & Product Designer",
    cover: doc(
      "si-kecil",
      1,
      "SI Kecil mobile application banner featuring interactive early childhood courses, child dashboard, and Puzzle Pintar game",
      "",
      [1800, 1013],
    ),
    gallery: [
      { src: "/docs/si-kecil/2.webp", alt: "SI Kecil login screen for children and companion accounts", frame: "phone", width: 303, height: 657 },
      { src: "/docs/si-kecil/3.webp", alt: "SI Kecil child home dashboard displaying level progress, completed quizzes, courses, and recommended activities", frame: "phone", width: 326, height: 693 },
      { src: "/docs/si-kecil/4.webp", alt: "SI Kecil interactive learning courses grouped by age, interest, and offline downloads", frame: "phone", width: 244, height: 520 },
      { src: "/docs/si-kecil/5.webp", alt: "SI Kecil quiz directory with themed early childhood quizzes", frame: "phone", width: 346, height: 745 },
      { src: "/docs/si-kecil/6.webp", alt: "SI Kecil interactive visual quiz question screen", frame: "phone", width: 347, height: 759 },
      { src: "/docs/si-kecil/7.webp", alt: "SI Kecil Puzzle Pintar gamified learning map with star rewards", frame: "phone", width: 430, height: 1222 },
      { src: "/docs/si-kecil/8.webp", alt: "SI Kecil automated student progress report list for parents and teachers", frame: "phone", width: 329, height: 530 },
    ],
    technologies: [
      technology("Figma", "Low-fidelity wireframes, high-fidelity interactive prototypes, and design system.", "figma"),
      technology("UX Research", "Value Proposition Canvas, parent & PAUD teacher interviews, personas, and SUS testing."),
      technology("User-Centered Design", "Journey maps, task analyses, information architecture, and iterative refinement."),
    ],
    caseStudy: {
      subtitle: "Designing a Connected Learning Experience for Early Childhood Education",
      info: [],
      background: {
        heading: "Bridging the gap between children's learning experiences at school and at home",
        intro: [
          "Early childhood development requires consistent support from both parents and teachers. However, maintaining effective learning experiences and monitoring children's progress can be challenging.",
          "Parents often have limited time to supervise their children's development, while PAUD teachers face considerable administrative workloads, particularly when preparing student progress reports. Meanwhile, conventional learning methods may struggle to maintain children's attention and engagement.",
        ],
        challengesIntro: "These challenges highlighted several key problems:",
        challenges: [
          {
            title: "Fragmented Learning Experiences",
            detail: "Learning activities and progress monitoring are often managed through separate platforms.",
          },
          {
            title: "Limited Parental Involvement",
            detail: "Parents need accessible information to better understand and support their children's development at home.",
          },
          {
            title: "Administrative Workload",
            detail: "Teachers spend considerable time evaluating learning outcomes and preparing progress reports.",
          },
          {
            title: "Low Learning Engagement",
            detail: "Conventional learning materials may not sufficiently capture children's attention and motivation.",
          },
        ],
        closing:
          "The challenge was to design an integrated and accessible platform that combines interactive learning, progress monitoring, and parent-teacher collaboration into a simple and engaging experience.",
      },
      solution: {
        kicker: "02. Solution & approach",
        heading: "An integrated learning platform designed for children, parents, and teachers",
        intro: [
          "We designed SI Kecil, a mobile application prototype that combines interactive educational activities with progress monitoring and parent-teacher connectivity.",
          "The application introduces two primary user roles: children and companions (parents or teachers), with functionalities tailored to their respective needs.",
        ],
        capabilitiesHeading: "Key Features",
        capabilities: [
          {
            title: "Interactive Learning Materials",
            detail:
              "Provides age-appropriate learning courses and educational content that children can explore with guidance.",
          },
          {
            title: "Quizzes & Educational Games",
            detail:
              "Introduces interactive activities and gamification elements, including points and rewards, to encourage learning engagement.",
          },
          {
            title: "Automated Progress Reports",
            detail:
              "Helps teachers monitor children's learning activities through automatically generated progress reports.",
          },
          {
            title: "Parent-Teacher Connectivity",
            detail:
              "Connects children's accounts with companion accounts, allowing parents and teachers to access and share learning progress.",
          },
          {
            title: "Offline Learning Access",
            detail:
              "Allows educational materials to be downloaded and accessed without a continuous internet connection.",
          },
        ],
        screens: withScreenTitles([
          { src: "/docs/si-kecil/2.webp", alt: "SI Kecil login screen for children and companion accounts", frame: "phone", width: 303, height: 657 },
          { src: "/docs/si-kecil/3.webp", alt: "SI Kecil child home dashboard displaying level progress, completed quizzes, courses, and recommended activities", frame: "phone", width: 326, height: 693 },
          { src: "/docs/si-kecil/4.webp", alt: "SI Kecil interactive learning courses grouped by age, interest, and offline downloads", frame: "phone", width: 244, height: 520 },
          { src: "/docs/si-kecil/5.webp", alt: "SI Kecil quiz directory with themed early childhood quizzes", frame: "phone", width: 346, height: 745 },
          { src: "/docs/si-kecil/6.webp", alt: "SI Kecil interactive visual quiz question screen", frame: "phone", width: 347, height: 759 },
          { src: "/docs/si-kecil/7.webp", alt: "SI Kecil Puzzle Pintar gamified learning map with star rewards", frame: "phone", width: 430, height: 1222 },
          { src: "/docs/si-kecil/8.webp", alt: "SI Kecil automated student progress report list for parents and teachers", frame: "phone", width: 329, height: 530 },
        ]),
        stepsHeading: "Design Approach",
        approachIntro: [
          "We applied a user-centered design process, beginning with Value Proposition Canvas development and interviews with parents and PAUD teachers to understand their needs and challenges.",
          "Research findings were translated into user personas, user journey maps, task analyses, and information architecture. We then developed low-fidelity and high-fidelity prototypes in Figma, followed by usability testing and iterative design improvements based on user feedback.",
        ],
        steps: [
          { title: "Value Proposition & Research", detail: "Built the Value Proposition Canvas and interviewed parents and PAUD teachers." },
          { title: "Personas & Journey Mapping", detail: "Translated insights into personas, journey maps, task analyses, and information architecture." },
          { title: "Prototyping in Figma", detail: "Designed low-fidelity wireframes, high-fidelity screens, and a role-tailored design system." },
          { title: "Usability Evaluation", detail: "Ran task-based usability testing with 5 participants and a SUS survey with 16 respondents." },
          { title: "Iterative Refinement", detail: "Applied 14 documented design refinements addressing usability issues across key workflows." },
        ],
      },
      roleSection: {
        heading: "UX Researcher & Product Designer",
        intro:
          "I contributed to the research and design process, translating the needs of parents, teachers, and children into structured product requirements and intuitive application interfaces.",
        groups: [
          {
            title: "User Research",
            bullets: [
              "Conducted user research involving parents and PAUD teachers to understand challenges in early childhood learning and progress monitoring.",
              "Synthesized user insights into personas, identifying user goals, frustrations, and expectations.",
            ],
          },
          {
            title: "UX Design & Prototyping",
            bullets: [
              "Developed user journey maps, task analyses, and information architecture to define application workflows.",
              "Designed low-fidelity wireframes and high-fidelity interfaces in Figma for children's learning activities and companion-facing features.",
              "Contributed to developing a dedicated design system and intuitive navigation tailored to different user roles.",
            ],
          },
          {
            title: "Usability Evaluation",
            bullets: [
              "Participated in task-based usability testing involving children, parents, and teachers.",
              "Analyzed user feedback to identify interaction issues and usability improvements.",
              "Refined the prototype based on evaluation findings, improving navigation clarity, interface readability, and interaction design.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Evaluating an integrated learning experience through user testing",
        intro:
          "The project resulted in a high-fidelity mobile application prototype integrating children's learning activities, progress reporting, and parent-teacher connectivity.",
        introParagraphs: [
          "The prototype underwent task-based usability testing with five participants representing the target user groups, followed by a System Usability Scale (SUS) evaluation involving 16 respondents.",
        ],
        resultsHeading: "Key Results",
        metrics: [
          {
            value: "85/100",
            label: "Average SUS Score",
            detail: "across 16 respondents.",
            accent: true,
          },
          {
            value: "5",
            label: "Usability Testing Participants",
            detail: "representing children, parents, and teachers.",
          },
          {
            value: "14",
            label: "Documented Design Refinements",
            detail: "addressing usability issues identified during evaluation.",
          },
        ],
        afterResults: [
          "User feedback informed improvements across several application workflows, including reward interactions, progress reports, course management, quiz accessibility, and account connectivity.",
        ],
        takeaways: [
          "This project strengthened my understanding of designing user experiences for different user groups within a single application.",
          "It also taught me that accessibility goes beyond visual simplicity. Designing for young children requires age-appropriate interactions, clear visual feedback, and intuitive navigation, while companion-facing features must communicate information effectively and support practical daily tasks.",
          "Through iterative usability testing, I learned how user feedback can reveal interaction issues that may not be apparent during the initial design process.",
        ],
      },
      contributors: {
        members: [
          { name: "Zufar Romli Amri" },
          { name: "Akhdan Taufiq Syofyan" },
          { name: "Muhammad Rafli Esa Pradana" },
          { name: "Priyapta Naufal Sudrajat" },
          { name: "Muhammad Radhiya Arshq" },
          { name: "Yudayana Arif Prasojo" },
        ],
      },
    },
  },
  raise: {
    initials: "R",
    tone: "sky",
    category: "AI Safety Prototype",
    summary:
      "An AI-powered workplace safety solution designed to monitor workers' posture, assess cumulative ergonomic exposure, and support preventive actions against occupational diseases.",
    role: "Product Owner & Frontend Engineer",
    teamSize: 4,
    cover: doc(
      "codex-hackathon",
      2,
      "RAISE project banner titled AI-Powered Cumulative Exposure Assessment for Occupational Disease Prevention",
      "",
      [1800, 1013],
    ),
    gallery: [
      doc("codex-hackathon", 3, "RAISE Workplace Health Overview dashboard showing cumulative exposure trends and HSE review priorities", "", [1800, 1326], "browser"),
      doc("codex-hackathon", 4, "RAISE employee ergonomic exposure monitoring and individual risk review view", "", [1800, 1125], "browser"),
      doc("codex-hackathon", 5, "RAISE Camera Hub interface for managing workplace posture monitoring camera feeds", "", [1800, 1125], "browser"),
      doc("codex-hackathon", 6, "RAISE recording archive for reviewing workplace posture sessions and exposure logs", "", [1800, 1125], "browser"),
      doc("codex-hackathon", 1, "The RAISE team in front of the Regional Codex Hackathon Indonesia backdrop", "", [1280, 854]),
    ],
    technologies: [
      technology("React", "Interactive HSE dashboards and camera monitoring interfaces.", "react"),
      technology("TypeScript", "Typed frontend application and data visualization logic.", "typescript"),
      technology("Vite", "Fast frontend build tooling and development workflow.", "vite"),
      technology("FastAPI", "Backend API connecting frontend interfaces to AI inference.", "fastapi"),
      technology("YOLO Pose", "Real-time computer vision body posture estimation."),
      technology("PyTorch", "Deep learning runtime supporting pose inference.", "pytorch"),
      technology("OpenCV", "Video frame capture and computer vision preprocessing.", "opencv"),
    ],
    caseStudy: {
      subtitle: "AI-Powered Cumulative Exposure Assessment for Occupational Disease Prevention",
      info: [],
      background: {
        heading: "Making occupational health risks more visible through continuous monitoring",
        intro: [
          "Occupational diseases remain a significant workplace health concern, yet many cases go unrecognized or are reported too late. Traditional workplace safety monitoring often focuses on identifying immediate hazards, making it difficult to understand the cumulative ergonomic exposure workers experience throughout their daily activities.",
          "Prolonged exposure to improper working postures can contribute to long-term occupational health risks. Without continuous monitoring and structured exposure assessment, safety teams may struggle to identify workers who require early preventive intervention.",
        ],
        closing:
          "The challenge was to develop a solution that could move beyond isolated posture observations by connecting workers' daily activities with cumulative exposure assessment and actionable safety insights.",
      },
      solution: {
        kicker: "02. Solution & approach",
        heading: "From posture monitoring to cumulative ergonomic risk awareness",
        intro: [
          "We developed RAISE (Risk Awareness and Intelligent Safety Evaluation), an AI-powered workplace safety prototype designed to help Health, Safety, and Environment (HSE) officers identify and assess ergonomic exposure more systematically.",
          "The solution combines computer vision and exposure analysis to transform workers' posture observations into information that can support preventive decision-making.",
        ],
        capabilitiesHeading: "Key Capabilities",
        capabilities: [
          {
            title: "Real-Time Posture Monitoring",
            detail: "Uses computer vision to monitor workers' body posture during workplace activities.",
          },
          {
            title: "Cumulative Exposure Assessment",
            detail:
              "Tracks ergonomic exposure over time for individual workers rather than evaluating posture as an isolated observation.",
          },
          {
            title: "Risk Assessment",
            detail:
              "Translates exposure information into risk indicators to help identify workers who may require attention.",
          },
          {
            title: "Preventive Insights",
            detail:
              "Provides visual information and alerts to support HSE officers in prioritizing preventive actions.",
          },
        ],
        screens: withScreenTitles([
          doc("codex-hackathon", 3, "RAISE Workplace Health Overview dashboard showing cumulative exposure trends and HSE review priorities", "", [1800, 1326], "browser"),
          doc("codex-hackathon", 4, "RAISE employee ergonomic exposure monitoring and individual risk review view", "", [1800, 1125], "browser"),
          doc("codex-hackathon", 5, "RAISE Camera Hub interface for managing workplace posture monitoring camera feeds", "", [1800, 1125], "browser"),
          doc("codex-hackathon", 6, "RAISE recording archive for reviewing workplace posture sessions and exposure logs", "", [1800, 1125], "browser"),
        ]),
        stepsHeading: "Product Approach",
        approachIntro: [
          "The prototype was developed around a workflow that connects camera-based posture monitoring with exposure analysis and dashboard visualization.",
          "The frontend provides interactive dashboards, camera monitoring interfaces, and exposure data visualizations, allowing HSE officers to review worker activity and understand potential ergonomic risks.",
        ],
        steps: [
          {
            title: "Camera Posture Monitoring",
            detail: "Captures workplace activity feeds and detects body posture using YOLO Pose and OpenCV.",
          },
          {
            title: "Cumulative Exposure Analysis",
            detail: "Aggregates posture observations over time per worker to compute ergonomic risk indicators.",
          },
          {
            title: "HSE Dashboard & Preventive Alerts",
            detail: "Visualizes exposure trends and surfaces alerts so safety officers can prioritize early intervention.",
          },
        ],
      },
      roleSection: {
        heading: "Product Owner & Frontend Engineer",
        intro:
          "I contributed to both product direction and frontend development, translating occupational safety requirements into a feasible prototype while coordinating the team's execution.",
        groups: [
          {
            title: "Product Ownership",
            bullets: [
              "Conducted desk research on occupational health and safety challenges to identify relevant product opportunities.",
              "Translated domain requirements into technical specifications and MVP scope, prioritizing daily activity analysis, cumulative exposure monitoring, risk scoring, and preventive alerts.",
              "Led a four-member cross-functional team during a seven-hour hackathon sprint, coordinating task allocation, progress check-ins, and deliverable execution.",
            ],
          },
          {
            title: "Frontend Development",
            bullets: [
              "Developed interactive dashboards to present AI-generated insights and ergonomic exposure information.",
              "Built camera monitoring interfaces to support workplace posture observation.",
              "Implemented exposure data visualizations to help communicate cumulative risk information in a more accessible format.",
              "Integrated frontend components with the application's AI-powered processing workflow.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Delivering an AI-powered workplace safety prototype within a time-constrained sprint",
        intro:
          "The project resulted in a functional prototype demonstrating how computer vision and cumulative exposure assessment could be brought together to support occupational disease prevention.",
        resultsHeading: "Project Highlights",
        metrics: [
          {
            value: "7 Hours",
            label: "Development Sprint",
            detail: "to conceptualize and deliver the prototype.",
            accent: true,
          },
          {
            value: "4",
            label: "Member Team",
            detail: "coordinated across product and technical responsibilities.",
          },
          {
            value: "3",
            label: "Core Product Areas",
            detail: "Real-time posture monitoring, cumulative exposure assessment, and preventive risk awareness.",
          },
        ],
        takeaways: [
          "This project strengthened my ability to translate a complex domain problem into a focused technical product within a limited development timeframe.",
          "It also provided practical experience balancing product ownership with hands-on frontend engineering, particularly in presenting complex AI-generated information through interfaces that support clear and actionable decision-making.",
        ],
      },
      contributors: {
        photo: doc(
          "codex-hackathon",
          1,
          "The RAISE team in front of the Regional Codex Hackathon Indonesia backdrop",
          "",
          [1280, 854],
        ),
        members: [
          { name: "Zufar Romli Amri" },
          { name: "Priyapta Naufal Sudrajat" },
          { name: "Muhammad Rafli Esa Pradana" },
          { name: "Nayla Hanum Sayyidina" },
        ],
      },
    },
  },
  udehnih: {
    initials: "U",
    tone: "sky",
    category: "Web application",
    summary:
      "A web-based learning platform that connects students, tutors, and administrators through integrated course management, enrollment, payment processing, and user support workflows.",
    role: "Backend Developer",
    teamSize: 6,
    cover: doc(
      "udehnih",
      2,
      "Udehnih e-learning and course management platform showcase banner",
      "",
      [1800, 1013],
    ),
    gallery: [
      doc("udehnih", 3, "Udehnih course browsing page", "", [1800, 1125], "browser"),
      doc("udehnih", 4, "Udehnih course detail and enrollment page", "", [1800, 1125], "browser"),
      doc("udehnih", 5, "Udehnih enrolled courses page", "", [1800, 1125], "browser"),
      doc("udehnih", 6, "Udehnih tutor registration page", "", [1800, 1125], "browser"),
      doc("udehnih", 7, "Udehnih course reviews and ratings page", "", [1800, 1125], "browser"),
      doc("udehnih", 8, "Udehnih student report submission and tracking page", "", [1800, 1125], "browser"),
      doc("udehnih", 9, "Udehnih staff report management dashboard", "", [1800, 1125], "browser"),
    ],
    technologies: [
      technology("Java", "Backend implementation and layered business logic.", "openjdk"),
      technology("Spring Boot", "REST APIs, JWT security, and modular monolithic backend.", "springboot"),
      technology("PostgreSQL", "Relational database for courses, payments, reviews, and reports.", "postgresql"),
      technology("Thymeleaf", "Server-side HTML templating for student, tutor, and staff views.", "thymeleaf"),
      technology("Tailwind CSS", "Responsive interface styling across platform modules.", "tailwindcss"),
    ],
    caseStudy: {
      subtitle: "Building an Integrated E-Learning and Course Management Platform",
      info: [],
      background: {
        heading: "Bringing the essential learning experience into one platform",
        intro: [
          "Online learning platforms need more than just a place to access educational materials. They also require systems to manage course creation, student enrollment, payments, tutor verification, and user support.",
          "Without an integrated workflow, these activities can become fragmented, making course administration and learning management more difficult.",
          "To address this, we developed Udehnih, an e-learning platform designed to bring students, tutors, and administrative staff together in one system.",
        ],
        closing:
          "The main challenge was to build a platform that could support multiple user roles while maintaining consistent workflows, proper access control, and reliable data management across its different modules.",
      },
      solution: {
        kicker: "02. Solution & approach",
        heading: "An integrated platform for managing the complete course lifecycle",
        intro: [
          "Udehnih provides three primary user roles, each with distinct responsibilities and access permissions.",
        ],
        capabilitiesHeading: "Key Features",
        capabilities: [
          {
            title: "Course Browsing & Enrollment",
            detail:
              "Allows students to discover available courses, view course details, and enroll in free or paid courses.",
          },
          {
            title: "Course Creation & Management",
            detail:
              "Enables verified tutors to create, publish, update, and manage their courses and registered students.",
          },
          {
            title: "Payment Management",
            detail:
              "Supports course payment workflows, transaction tracking, and payment verification by staff.",
          },
          {
            title: "Staff Dashboard",
            detail:
              "Provides administrative capabilities for tutor verification, course approvals, transaction management, and refund requests.",
          },
          {
            title: "Review & Rating",
            detail: "Allows students to share feedback and ratings for completed courses.",
          },
          {
            title: "Report Management",
            detail:
              "Enables students to submit, manage, and track reports related to issues within the platform.",
          },
        ],
        screens: withScreenTitles([
          doc("udehnih", 3, "Udehnih course browsing page", "", [1800, 1125], "browser"),
          doc("udehnih", 4, "Udehnih course detail and enrollment page", "", [1800, 1125], "browser"),
          doc("udehnih", 5, "Udehnih enrolled courses page", "", [1800, 1125], "browser"),
          doc("udehnih", 6, "Udehnih tutor registration page", "", [1800, 1125], "browser"),
          doc("udehnih", 7, "Udehnih course reviews and ratings page", "", [1800, 1125], "browser"),
          doc("udehnih", 8, "Udehnih student report submission and tracking page", "", [1800, 1125], "browser"),
          doc("udehnih", 9, "Udehnih staff report management dashboard", "", [1800, 1125], "browser"),
        ]),
        stepsHeading: "Technical Approach",
        approachIntro: [
          "We implemented Udehnih using a modular monolithic architecture, separating application responsibilities into distinct functional modules.",
          "The backend was built with Java and Spring Boot, using a layered architecture that separates controllers, business services, and database access through repositories. PostgreSQL was used for relational data management, while Thymeleaf, HTML, and Tailwind CSS supported the frontend.",
          "The system also incorporated JWT-based authentication and role-based access control to manage user sessions and permissions.",
        ],
      },
      roleSection: {
        heading: "Backend Developer",
        intro:
          "I was primarily responsible for developing the Report module and contributed to shared authentication and backend engineering practices.",
        groups: [
          {
            title: "Report Module Development",
            bullets: [
              "Implemented the Report CRUD functionality, allowing students to create, view, update, and delete their submitted reports.",
              "Developed five REST API endpoints covering report creation, listing, detail retrieval, updates, and deletion.",
              "Implemented report validation and status-based restrictions to prevent modifications once reports had entered processing or completion stages.",
              "Integrated report functionality with user authentication and authorization to ensure users could only manage their own submissions.",
            ],
          },
          {
            title: "Authentication & Backend Engineering",
            bullets: [
              "Contributed to the shared JWT-based authentication and authorization implementation.",
              "Worked on input validation, request handling, and error management to maintain consistent API behavior.",
              "Applied layered backend design to separate business logic from HTTP request handling and database operations.",
            ],
          },
          {
            title: "Testing & Code Quality",
            bullets: [
              "Applied Test-Driven Development (TDD) practices when developing backend functionality.",
              "Used SonarQube to assess code quality and test coverage.",
              "Achieved over 95% test coverage for my implemented feature, with approximately 90% coverage across the overall project.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Delivering a modular e-learning platform with a complete administrative workflow",
        intro:
          "The project resulted in a deployed e-learning web application that integrated student learning activities, tutor course management, administrative operations, and user reporting.",
        resultsHeading: "Project Highlights",
        metrics: [
          {
            value: "95%+",
            label: "Feature Test Coverage",
            detail: "for my implemented module.",
            accent: true,
          },
          {
            value: "~90%",
            label: "Project Test Coverage",
            detail: "across the overall application.",
            accent: true,
          },
          {
            value: "7",
            label: "Functional Modules",
            detail: "covering authentication and the platform's core workflows.",
          },
          {
            value: "6",
            label: "Team Members",
            detail: "collaborating on the platform.",
          },
          {
            value: "5",
            label: "Report API Endpoints",
            detail: "implemented for report management.",
          },
        ],
        afterResults: [
          "The team also established an automated development and deployment workflow using GitHub Actions, Docker, and AWS EC2. Application monitoring was supported by Prometheus and Grafana.",
        ],
        takeaways: [
          "This project strengthened my understanding of designing and building backend systems with clear separation of responsibilities, role-based access control, and structured business workflows.",
          "It also provided practical experience in developing REST APIs, managing relational data, writing maintainable code, and maintaining software quality through testing and static analysis.",
          "Working within a modular team environment taught me the importance of clear API contracts, consistent implementation patterns, and coordination between independently developed components.",
        ],
      },
      contributors: {
        photo: doc(
          "udehnih",
          1,
          "The Udehnih team in front of the Fakultas Ilmu Komputer Universitas Indonesia wall",
          "",
          [1600, 900],
        ),
        members: [
          { name: "Aliefa Alsyafiandra Setiawati Mahdi" },
          { name: "Farrel Athalla Muljawan" },
          { name: "Madeline Clairine Gultom" },
          { name: "Mahesa Farih Prasetyo" },
          { name: "Sabina Maritza Moenzil" },
          { name: "Zufar Romli Amri" },
        ],
      },
    },
  },
  "sovita-mobile": {
    initials: "SM",
    tone: "sun",
    category: "Mobile application",
    summary:
      "A mobile application designed to help travelers discover and explore local souvenir products across Denpasar, Bali, through personalized recommendations, product discovery, and community-driven features.",
    role: "Mobile Developer — Product Review & Rating Module",
    teamSize: 6,
    cover: doc(
      "sovita-mobile",
      1,
      "SOVITA Mobile banner showcasing Denpasar souvenir discovery, product reviews, and add review screens",
      "",
      [1800, 1013],
    ),
    gallery: [
      { src: "/docs/sovita-mobile/3.webp", alt: "SOVITA Mobile landing screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/4.webp", alt: "SOVITA Mobile home screen with search bar, categories, and popular products", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/5.webp", alt: "SOVITA Mobile product detail screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/6.webp", alt: "SOVITA Mobile product reviews and star ratings screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/7.webp", alt: "SOVITA Mobile add product review form", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/8.webp", alt: "SOVITA Mobile shopping cart and checkout screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/9.webp", alt: "SOVITA Mobile wishlist with priority and category filters", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/10.webp", alt: "SOVITA Mobile community discussion forum screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/11.webp", alt: "SOVITA Mobile promotions and discount vouchers screen", frame: "phone", width: 810, height: 1800 },
      { src: "/docs/sovita-mobile/2.webp", alt: "SOVITA Mobile user profile screen", frame: "phone", width: 810, height: 1800 },
    ],
    technologies: [
      technology("Flutter", "Cross-platform mobile UI and Product Review & Rating module.", "flutter"),
      technology("Dart", "Data models, validation, and asynchronous FutureBuilder workflows.", "dart"),
      technology("Django REST API", "Backend web service consumed via HTTP and JSON.", "django"),
    ],
    caseStudy: {
      subtitle: "Discover Local Souvenirs, Create Unforgettable Memories",
      info: [],
      background: {
        heading: "Making local souvenirs easier to discover",
        intro: [
          "Traveling to a new destination often comes with the desire to bring home memorable souvenirs. However, finding suitable local products can be challenging, especially when information about available products and their stores is scattered across different sources.",
          "To address this challenge, we developed SOVITA (Souvenir Kita), a mobile application that helps travelers discover, explore, and compare local souvenirs available in Denpasar.",
        ],
        closing:
          "The main challenge was to create a platform that organizes local product information while providing convenient ways for users to explore products, interact with listings, and discover items based on their preferences.",
      },
      solution: {
        kicker: "02. Solution & approach",
        heading: "A mobile platform for discovering local souvenirs",
        intro: [
          "SOVITA brings souvenir discovery and product exploration into a single mobile application. Users can browse available products, filter items by category, and explore different offerings from local stores.",
        ],
        capabilitiesHeading: "Key Features",
        capabilities: [
          {
            title: "Product Discovery",
            detail:
              "Displays available souvenir products with detailed information and personalized product recommendations.",
          },
          {
            title: "Category Filtering",
            detail:
              "Helps users explore products based on categories such as handicrafts, local food, and clothing.",
          },
          {
            title: "Personalized Dashboard",
            detail:
              "Presents product recommendations based on user preferences provided during registration.",
          },
          {
            title: "Product Reviews & Ratings",
            detail:
              "Allows authenticated users to share feedback and rate specific products.",
          },
          {
            title: "Wishlist & Shopping Cart",
            detail:
              "Enables users to save interesting products and organize items they intend to purchase.",
          },
          {
            title: "Community Forum & Promotions",
            detail:
              "Provides a space for product-related discussions and information about available promotions.",
          },
        ],
        screens: withScreenTitles([
          { src: "/docs/sovita-mobile/3.webp", alt: "SOVITA Mobile landing screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/4.webp", alt: "SOVITA Mobile home screen with search bar, categories, and popular products", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/5.webp", alt: "SOVITA Mobile product detail screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/6.webp", alt: "SOVITA Mobile product reviews and star ratings screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/7.webp", alt: "SOVITA Mobile add product review form", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/8.webp", alt: "SOVITA Mobile shopping cart and checkout screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/9.webp", alt: "SOVITA Mobile wishlist with priority and category filters", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/10.webp", alt: "SOVITA Mobile community discussion forum screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/11.webp", alt: "SOVITA Mobile promotions and discount vouchers screen", frame: "phone", width: 810, height: 1800 },
          { src: "/docs/sovita-mobile/2.webp", alt: "SOVITA Mobile user profile screen", frame: "phone", width: 810, height: 1800 },
        ]),
        stepsHeading: "Technical Approach",
        approachIntro: [
          "The application was developed using Flutter and integrated with a web service to retrieve and exchange application data.",
          "The mobile application consumes HTTP responses, maps JSON data into application models, and uses asynchronous data loading with FutureBuilder to display information dynamically.",
          "This approach supports the separation of data handling from the mobile interface while enabling dynamic content retrieval and integration with backend services.",
        ],
      },
      roleSection: {
        heading: "Mobile Developer — Product Review & Rating Module",
        intro:
          "I was responsible for developing the Product Review module, enabling users to share their experiences and provide ratings for specific souvenir products.",
        groups: [
          {
            title: "Product Review & Rating",
            bullets: [
              "Implemented the product review functionality, allowing authenticated users to submit feedback on selected products.",
              "Developed the rating interaction to let users evaluate products and share their opinions.",
              "Integrated the review functionality into the application's product experience.",
            ],
          },
          {
            title: "Mobile Development & Integration",
            bullets: [
              "Worked with the mobile application's web service integration workflow using HTTP requests and JSON data.",
              "Utilized data models to structure API responses for application consumption.",
              "Worked with asynchronous data handling to support dynamic content rendering in Flutter.",
            ],
          },
        ],
      },
      outcome: {
        heading: "Delivering an integrated mobile experience for local product discovery",
        intro:
          "The project resulted in a deployed mobile application bringing together product discovery, personalized recommendations, product reviews, wishlists, shopping carts, community discussions, and promotional information.",
        resultsHeading: "Project Highlights",
        metrics: [
          {
            value: "6",
            label: "Functional Modules",
            detail: "covering the main product experience and supporting features.",
            accent: true,
          },
          {
            value: "6",
            label: "Team Members",
            detail: "collaborating across the application.",
          },
          {
            value: "1",
            label: "Public App Release",
            detail: "distributed through Microsoft App Center.",
          },
        ],
        afterResults: [
          "The application brought its core product discovery and user interaction features together in a single mobile experience.",
        ],
        takeaways: [
          "This project strengthened my experience in mobile application development using Flutter, particularly in consuming REST APIs, handling JSON responses, and managing asynchronous data.",
          "It also improved my understanding of integrating independently developed modules into a cohesive application, emphasizing clear API communication and collaboration across the development team.",
        ],
      },
      contributors: {
        members: [
          { name: "Arzaka Raffan Mawardi" },
          { name: "Muhammad Rafli Esa Pradana" },
          { name: "Muhammad Raihan Maulana" },
          { name: "Muhammad Reyhan Ardian" },
          { name: "Wisnu Nugroho" },
          { name: "Zufar Romli Amri" },
        ],
      },
    },
  },
};

export const projects: PortfolioProject[] = sourceProjects.map((project) => ({
  slug: project.slug,
  number: project.number,
  title: project.title,
  initials: project.title[0],
  summary: project.summary,
  period: project.period,
  category: "University project",
  projectType: "Team project",
  featured: project.featured,
  hasCaseStudy: project.hasCaseStudy,
  tone: "leaf",
  facts: project.facts,
  background: project.context || undefined,
  contributions: project.contributions,
  technologies: project.tags.map((name) => technology(name)),
  gallery: [],
  links: project.url ? [{ label: project.linkLabel, url: project.url }] : [],
  ...projectDetails[project.slug],
}));

export type CtfTier = "award" | "finalist" | "qualifier";

export type CtfEntry = {
  name: string;
  stage: string;
  /** The result alone, for the flags that lead with it; `note` is its context. */
  result?: string;
  note?: string;
  year: string;
  tier: CtfTier;
};

export const ctfWriteupsUrl =
  "https://drive.google.com/drive/folders/1bji9C03IMuBbq_jLM5Dri8L8J0NVzoOO?usp=sharing";

export const ctfCompetitions: CtfEntry[] = [
  { name: "ARKAVIDIA 10.0", stage: "Honorable Mention · 4th", result: "4th Place", note: "Honorable Mention", year: "2026", tier: "award" },
  { name: "Hack The Box · Project Nightfall", stage: "62nd / 589 · Final", result: "62nd Place", note: "International CTF", year: "2026", tier: "finalist" },
  { name: "HackToday 2026", stage: "Finalist", note: "National CTF", year: "2026", tier: "finalist" },
  { name: "Hology 9.0", stage: "Qualified for Final", note: "National CTF", year: "2026", tier: "finalist" },
  { name: "ARKAVIDIA 11.0", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "SCHEMATICS 2026", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "JOINTS UGM 2026", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "GEMASTIK 19", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "CTF Polri", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "FIT Competition 2026", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "FindIT 2026", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "ARA 7.0", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "NETCOMP 4.0", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "RECURSION 2.0", stage: "Qualifiers", year: "2026", tier: "qualifier" },
  { name: "Cyber Jawara 2025", stage: "Qualifiers", year: "2025", tier: "qualifier" },
  { name: "NCW 2025", stage: "Qualifiers", year: "2025", tier: "qualifier" },
];

export const experienceCategories: { id: ExperienceCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "organization", label: "Organization" },
  { id: "volunteering", label: "Volunteering" },
];

const experienceLogos = {
  betis: { src: "/docs/experience-logos/1.webp", alt: "BETIS Fasilkom UI logo", bg: "#f4efe4", fit: "cover" as const },
  bni: { src: "/logos/bni.svg", alt: "Bank Negara Indonesia logo", bg: "#ffffff", fit: "contain" as const },
  compfest: { src: "/docs/experience-logos/3.webp", alt: "COMPFEST logo", bg: "#000000", fit: "cover" as const },
  ddp0: { src: "/docs/experience-logos/4.webp", alt: "Dasar-Dasar Pemrograman 0 logo", bg: "#2b2a44", fit: "cover" as const },
  fasilkomUi: {
    src: "/docs/experience-logos/5.webp",
    alt: "Faculty of Computer Science, Universitas Indonesia logo",
    bg: "#ffffff",
    fit: "contain" as const,
  },
  ristek: { src: "/docs/experience-logos/6.webp", alt: "RISTEK Fasilkom UI logo", bg: "#ffffff", fit: "contain" as const },
  siwakNg: { src: "/docs/experience-logos/7.webp", alt: "SIWAK-NG logo", bg: "#ffffff", fit: "contain" as const },
  toska: { src: "/docs/experience-logos/8.webp", alt: "TOSKA KEMAS UI logo", bg: "#1f3e78", fit: "cover" as const },
};

const experienceExtras: Record<
  string,
  {
    badge?: string;
    location?: string;
    logo?: ExperienceLogo;
    summary?: string;
    cardItems?: string[];
    overview?: string;
    highlights?: string[];
    keyHighlights?: QuantifiedStat[];
    subRoles?: ExperienceSubRole[];
    contributions?: { title: string; detail: string }[];
    contributionsTitle?: string;
    technologies?: Technology[];
    technologiesTitle?: string;
    researchAreas?: string[];
    researchAreasTitle?: string;
    images?: PortfolioMedia[];
  }
> = {
  "bni-ai-researcher-intern": {
    badge: "Internship",
    location: "Jakarta, Indonesia",
    logo: experienceLogos.bni,
    summary:
      "Researched Graph Neural Networks and Federated Learning for Anti-Money Laundering, and built a full-stack graph-based transaction analysis dashboard.",
    overview:
      "Worked on Anti-Money Laundering (AML) initiatives, progressing from Graph Neural Network research to the development of a graph-based transaction analysis dashboard. Independently conducted research, model experimentation, and end-to-end implementation of a practical decision-support tool for identifying suspicious transaction patterns.",
    keyHighlights: [
      {
        value: "End-to-End",
        label: "Independent Research & Delivery",
        detail: "From GNN & Federated Learning experimentation to a full-stack AML analysis dashboard.",
        accent: true,
      },
      {
        value: "GAT + FedAvg",
        label: "Privacy-Preserving AML",
        detail: "Benchmarked graph neural networks and federated learning under cross-bank data constraints.",
      },
      {
        value: "Graph + Rules",
        label: "Investigator Decision Support",
        detail: "Custom graph data structures and configurable deterministic rules to flag suspicious patterns.",
      },
    ],
    contributions: [
      {
        title: "AML Research & Model Development",
        detail:
          "Conducted literature reviews, designed experiments, implemented, and evaluated various Graph Neural Network architectures, including Graph Attention Networks (GAT), alongside Federated Learning approaches using Federated Averaging (FedAvg). Explored privacy-preserving collaborative learning to address the challenge of banks having limited access to one another's transaction data.",
      },
      {
        title: "Research Evaluation",
        detail:
          "Benchmarked different model architectures and learning strategies using synthetic banking data to assess their applicability to AML detection.",
      },
      {
        title: "AML Dashboard Development",
        detail:
          "Independently developed a full-stack graph-based transaction analysis dashboard, shifting the approach from relying solely on automated ML predictions toward assisting human investigators in identifying suspicious transaction patterns.",
      },
      {
        title: "Rule-Based Pattern Detection",
        detail:
          "Implemented graph pattern analysis and configurable detection rules to flag potentially suspicious transactions for further investigation, using custom graph data structures and deterministic algorithms.",
      },
    ],
    technologies: [
      technology("Python", undefined, "python"),
      technology("React", undefined, "react"),
      technology("TypeScript", undefined, "typescript"),
      technology("FastAPI", undefined, "fastapi"),
      technology("NumPy", undefined, "numpy"),
      technology("SciPy", undefined, "scipy"),
    ],
    researchAreas: ["Graph Neural Networks", "Federated Learning", "Graph Analysis"],
    images: [
      { ...doc("bni", 2, "Group photo with the team at the BNI office", "", [1600, 900]), position: "31% center" },
      { ...doc("bni", 1, "Group photo with the team in front of the wondrhub sign", "", [960, 1280]), position: "center 68%" },
    ],
  },
  "ui-teaching-assistant": {
    badge: "Part Time",
    location: "Depok, Indonesia",
    logo: experienceLogos.fasilkomUi,
    cardItems: [
      "Coordinator of Teaching Assistant for Linear Algebra Odd 2026/2027",
      "Coordinator of Teaching Assistant for Linear Algebra Even 2025/2026",
      "Teaching Assistant for Linear Algebra Odd 2025/2026",
      "Teaching Assistant for Introduction to Digital System Odd 2024/2025",
    ],
    overview:
      "Four consecutive semesters of teaching and academic coordination at the Faculty of Computer Science, Universitas Indonesia — progressing from Teaching Assistant to Coordinator of Teaching Assistants for Linear Algebra.",
    keyHighlights: [
      {
        value: "~510",
        label: "Students Supported",
        detail: "~390 across 2 semesters as Linear Algebra TA Coordinator + ~120 across Linear Algebra & Digital Systems classes.",
        accent: true,
      },
      {
        value: "4 Semesters",
        label: "Academic Appointments",
        detail: "2× Linear Algebra TA Coordinator and 2× Teaching Assistant at Fasilkom UI.",
      },
      {
        value: "13",
        label: "Learning Worksheets Authored",
        detail: "Independently developed Lembar Kerja (LK), coding assignments, and answer keys.",
      },
      {
        value: "14 TAs",
        label: "Teaching Assistants Coordinated",
        detail: "Coordinated 8 TAs (Odd 2026/2027) and 6 TAs (Even 2025/2026) alongside 4 lecturers per semester.",
      },
    ],
    subRoles: [
      {
        title: "Coordinator of Teaching Assistants — Linear Algebra",
        period: "Odd Semester 2026/2027 & Even Semester 2025/2026",
        overview:
          "Coordinated teaching assistant teams and academic activities for Linear Algebra courses, supporting approximately 390 students across two semesters in collaboration with four course lecturers per semester.",
        heading: "Key Responsibilities & Contributions",
        items: [
          {
            title: "Team Coordination",
            detail:
              "Coordinated 8 teaching assistants for Odd Semester 2026/2027 and 6 teaching assistants for Even Semester 2025/2026, organizing task distribution and ensuring the smooth execution of course activities.",
          },
          {
            title: "Learning Material Development",
            detail:
              "Independently developed 13 Learning Worksheets (Lembar Kerja / LK) across both semesters, along with coding assignments and answer keys in coordination with course lecturers. The materials covered systems of linear equations, matrix algebra, determinants, vectors, vector spaces, inner product spaces, eigenvalues and eigenvectors, and linear transformations.",
          },
          {
            title: "Academic Operations",
            detail:
              "Coordinated the distribution of responsibilities for worksheet grading, academic assistance, student reflections, discussion forum participation tracking, and Focus Group Discussions (FGDs).",
          },
          {
            title: "Assessment & Learning Activities",
            detail:
              "Prepared practice exercises and fun quizzes for teaching sessions, collaborating with other teaching assistants when needed.",
          },
          {
            title: "Student Engagement",
            detail:
              "Organized FGD groups and coordinated with academic administrative staff to support quiz and course assistance arrangements.",
          },
        ],
      },
      {
        title: "Teaching Assistant — Linear Algebra",
        period: "Odd Semester 2025/2026",
        overview:
          "Supported approximately 60 students in a Linear Algebra class taught by Prof. Dr. Kasiyah, M.Sc., working alongside the course coordinator and 9 other teaching assistants.",
        heading: "Key Responsibilities",
        items: [
          {
            detail:
              "Assisted students in understanding Linear Algebra concepts through structured academic support sessions.",
          },
          { detail: "Evaluated Learning Worksheets and student reflections." },
          {
            detail:
              "Monitored and recorded student participation in weekly discussion forums, FGDs, and academic assistance activities.",
          },
          {
            detail:
              "Assisted with the supervision of quizzes, midterm examinations, and final examinations.",
          },
        ],
      },
      {
        title: "Teaching Assistant — Introduction to Digital Systems",
        period: "Odd Semester 2024/2025",
        overview:
          "Supported approximately 60 students in a class taught by Prof. Dr. Ir. Petrus Mursanto, M.Sc., IPU, collaborating with a team of 18 other teaching assistants.",
        heading: "Key Responsibilities & Contributions",
        items: [
          { detail: "Assessed 8 individual assignments and 8 laboratory assignments." },
          {
            detail:
              "Developed tutorial questions covering sequential circuits to support students' understanding of digital system concepts.",
          },
          { detail: "Supported laboratory and academic learning activities." },
          {
            detail:
              "Assisted with the supervision of quizzes, midterm examinations, and final examinations.",
          },
        ],
      },
    ],
    images: [
      doc(
        "ta-digital-system",
        1,
        "Introduction to Digital System teaching assistant team photo, odd semester 2024/2025",
        "",
        [1800, 1350],
      ),
      doc(
        "ta-linear-algebra",
        1,
        "Linear Algebra lecturers and teaching assistants in a meeting room",
        "",
        [1280, 681],
      ),
      {
        ...doc(
          "ta-linear-algebra",
          2,
          "Linear Algebra class making heart hand signs after the final tutorial",
          "",
          [1108, 1477],
        ),
        position: "center 86%",
      },
    ],
  },
  "ristek-netsos-member": {
    location: "Depok, Indonesia",
    logo: experienceLogos.ristek,
    overview:
      "An active member of RISTEK's cybersecurity division, participating in technical learning sessions, collaborative CTF competitions, and hands-on challenge development to strengthen practical cybersecurity skills.",
    contributionsTitle: "Key Activities & Contributions",
    contributions: [
      {
        title: "Technical Learning",
        detail:
          "Participated in internal classes and biweekly CTF sessions covering Digital Forensics, Cryptography, Web Exploitation, Reverse Engineering, Binary Exploitation, Penetration Testing, Malware Analysis, Incident Response, Blockchain, and Boot2Root.",
      },
      {
        title: "CTF Challenge Development",
        detail:
          "Created beginner-friendly challenges for Bobol by RISTEK, an internal community CTF platform, including 2 easy-level Reverse Engineering challenges.",
      },
      {
        title: "Competition Challenge Development",
        detail:
          "Developed 2 challenges for Pekan RISTEK CTF, a university-level competition involving approximately 25 teams: 1 easy-level Jail challenge and 1 medium-level Reverse Engineering challenge.",
      },
      {
        title: "CTF Participation",
        detail:
          "Collaborated with fellow NetSOS members in national and international CTF competitions, including Hack The Box Global Cyber Skills Benchmark 2026.",
      },
    ],
    technologiesTitle: "Tools",
    technologies: [
      technology("Python", undefined, "python"),
      technology("Bash", undefined, "gnubash"),
      technology("Linux", undefined, "linux"),
      technology("Burp Suite", undefined, "burpsuite"),
      technology("Wireshark", undefined, "wireshark"),
      technology("Autopsy"),
      technology("FTK Imager"),
    ],
    researchAreasTitle: "Knowledge",
    researchAreas: [
      "Digital Forensics",
      "Reverse Engineering",
      "Web Exploitation",
      "Binary Exploitation",
      "Cryptography",
    ],
    images: [
      doc("ristek", 1, "Group photo of RISTEK Fasilkom UI members on a staircase", "With RISTEK Fasilkom UI", [1800, 1200]),
      doc("ristek", 2, "RISTEK Fasilkom UI members posing on a staircase", "RISTEK Fasilkom UI", [1800, 1200]),
    ],
  },
  "toska-socialization-coordinator": {
    logo: experienceLogos.toska,
    highlights: ["10,000+ students reached", "50+ schools", "100 mentoring participants"],
  },
  "siwak-ng-project-officer": {
    logo: experienceLogos.siwakNg,
    highlights: ["33 committee staff", "53%+ participation", "28%+ mentoring enrollment"],
  },
  "compfest-sponsorship-expert": {
    logo: experienceLogos.compfest,
    highlights: ["End-to-end corporate MoU", "Staff coordination"],
  },
  "ddp0-mentor": {
    logo: experienceLogos.ddp0,
    highlights: ["3 Python mentees"],
  },
  "betis-quantitative-tutor": { logo: experienceLogos.betis },
  "toska-socialization-staff": {
    logo: experienceLogos.toska,
    highlights: ["10+ schools"],
  },
};

const extras = (id: string) => ({
  badge: experienceExtras[id]?.badge,
  location: experienceExtras[id]?.location,
  logo: experienceExtras[id]?.logo,
  ...(experienceExtras[id]?.summary ? { summary: experienceExtras[id]?.summary } : {}),
  cardItems: experienceExtras[id]?.cardItems,
  overview: experienceExtras[id]?.overview,
  highlights: experienceExtras[id]?.highlights,
  keyHighlights: experienceExtras[id]?.keyHighlights,
  subRoles: experienceExtras[id]?.subRoles,
  contributions: experienceExtras[id]?.contributions,
  contributionsTitle: experienceExtras[id]?.contributionsTitle,
  technologies: experienceExtras[id]?.technologies,
  technologiesTitle: experienceExtras[id]?.technologiesTitle,
  researchAreas: experienceExtras[id]?.researchAreas,
  researchAreasTitle: experienceExtras[id]?.researchAreasTitle,
  images: experienceExtras[id]?.images ?? [],
});

export const experiences: PortfolioExperience[] = [
  ...experience.map((role, index): PortfolioExperience => ({
    id: role.id,
    title: role.title,
    organization: index === 0 ? "PT Bank Negara Indonesia (Persero) Tbk (BNI)" : role.organization,
    period: index === 0 ? "July – December 2026" : role.period,
    category: index < 2 ? "work" : "organization",
    summary: role.summary,
    responsibilities: role.bullets,
    links: [],
    ...extras(role.id),
  })),
  ...otherOrganizations.map(
    (role): PortfolioExperience => ({
      ...role,
      category: "organization",
      responsibilities: [],
      links: [],
      ...extras(role.id),
    }),
  ),
  ...community
    .filter((role) => role.published !== false)
    .map((role): PortfolioExperience => ({
      id: role.id,
      title: role.title,
      organization: role.organization,
      period: role.period,
      category: "volunteering",
      summary: role.summary,
      responsibilities: role.bullets,
      links: [],
      ...extras(role.id),
      ...(role.id === "toska-socialization-coordinator"
        ? {
            teamDescription:
              "Two sub-coordinators and 11 staff members across Socialization and Mentoring; more than 40 individuals involved in outreach.",
          }
        : {}),
      ...(role.id === "siwak-ng-project-officer"
        ? { teamDescription: "33 organizing-committee staff members." }
        : {}),
    })),
];

/**
 * Every achievement reads in the same order: category (kind of competition), title (the
 * result itself), event (its official name), description (one sentence of context).
 */
const achievementOverrides: Record<string, Partial<PortfolioAchievement>> = {
  arkavidia: {
    title: "4th Place · Honorable Mention",
    event: "ARKAVIDIA 10.0 Capture the Flag",
    organizer: "HMIF ITB",
    category: "National CTF",
    tier: "award",
    highlight: true,
    description:
      "Recognized with an Honorable Mention after securing 4th place at ARKAVIDIA 10.0 CTF, hosted by HMIF ITB.",
    evidence: [
      {
        ...doc(
          "achievements",
          2,
          "On-stage awarding photo receiving Honorable Mention at ARKAVIDIA 10.0 CTF",
          "",
          [533, 800],
        ),
        position: "center 40%",
      },
      doc(
        "achievements",
        1,
        "Official ARKAVIDIA 10.0 Capture the Flag finalist certificate from HMIF ITB",
        "",
        [1800, 1272],
      ),
    ],
  },
  "htb-nightfall": {
    title: "62nd Place · 589 Teams",
    event: "Hack The Box · Global Cyber Skills Benchmark 2026",
    organizer: "Hack The Box",
    category: "International CTF",
    tier: "award",
    highlight: true,
    team: "NetSOS RISTEK",
    role: "Contributed 6 solved challenges",
    description:
      "The NetSOS RISTEK team ranked 62nd out of 589 teams, completing 112 of 126 challenges overall.",
    evidence: [
      doc(
        "achievements",
        4,
        "Hack The Box Global Cyber Skills Benchmark 2026 Project Nightfall certificate ranking 62nd of 589 teams",
        "",
        [491, 347],
      ),
    ],
  },
  "codex-hackathon": {
    title: "Selected · Top 30 Teams",
    event: "SEA × OpenAI Regional Codex Hackathon Indonesia",
    organizer: "Sea × OpenAI",
    category: "National Hackathon",
    tier: "prestige",
    highlight: true,
    description:
      "Selected through the national screening process as one of 30 teams invited to participate in the Indonesian regional hackathon.",
    evidence: [
      doc(
        "codex-hackathon",
        1,
        "Team photo in front of the Regional Codex Hackathon Indonesia backdrop",
        "",
        [1280, 854],
      ),
      doc(
        "achievements",
        3,
        "Official Sea × OpenAI Regional Codex Hackathon Indonesia certificate of participation",
        "",
        [1800, 1273],
      ),
    ],
  },
  ittoday: {
    title: "Finalist · Top 10 Teams",
    event: "HackToday 2026 · ITTODAY Capture the Flag",
    organizer: "IPB University",
    category: "National CTF",
    tier: "finalist",
    description:
      "Placed 2nd in the qualifiers and reached the final, hosted by IPB University, as one of the top 10 teams.",
    evidence: [
      doc(
        "achievements",
        5,
        "Official HackToday 2026 ITTODAY Capture the Flag Finalist certificate from IPB University",
        "",
        [1800, 1273],
      ),
    ],
  },
};

const achievementOrder = ["arkavidia", "ittoday", "codex-hackathon", "htb-nightfall"];

export const achievements: PortfolioAchievement[] = achievementOrder
  .map((id) => sourceAchievements.find((item) => item.id === id))
  .filter((item): item is (typeof sourceAchievements)[number] => Boolean(item))
  .map((item) => ({
    id: item.id,
    title: item.title,
    event: item.event,
    year: item.year,
    category: item.label,
    evidence: [],
    links: [],
    ...achievementOverrides[item.id],
  }));
