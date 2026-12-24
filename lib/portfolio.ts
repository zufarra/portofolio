export const profile = {
  name: "Zufar Romli Amri",
  email: "zufarromli@gmail.com",
  github: "https://github.com/zufarra",
  linkedin: "https://www.linkedin.com/in/zufar-romli-amri/",
  headline: "I build software with a security mindset.",
  description: "Computer Science undergraduate at Universitas Indonesia, working across software development, AI research, and hands-on cybersecurity.",
};

export type Project = {
  slug: string; title: string; subtitle: string; number: string; period: string;
  summary: string; introduction: string; focus: string; tags: string[];
  contributions: string[]; url: string; linkLabel: string; visual: "generator" | "learning" | "mobile" | "web";
  featured: boolean; hasCaseStudy: boolean; context: string; limitations: string;
  facts?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "excel-generator", title: "Excel Generator", subtitle: "From structured data to something useful.", number: "01", period: "Feb – Jun 2026",
    summary: "Turning LLM-generated JSON into downloadable spreadsheets, with persistent sessions and a connected web interface.",
    introduction: "Excel Generator connects a Next.js and TypeScript interface to Django backend services for generating standardized data outputs. My contributions covered data transformation, API integration, persistent generation sessions, and Agile delivery coordination.",
    focus: "Backend services · Frontend integration · Agile coordination",
    tags: ["Django", "Next.js", "TypeScript", "REST APIs"],
    contributions: [
      "Developed Django backend services to transform structured LLM-generated JSON into standardized CSV and Excel outputs for downloadable data delivery.",
      "Integrated a Next.js and TypeScript frontend with backend REST APIs, enabling file uploads, generation requests, and downloads of .xlsx and .csv outputs.",
      "Implemented a GPT-like session-history backend to persist generation sessions, manage previous outputs, and support file re-downloads.",
      "Facilitated Agile ceremonies and sprint planning for a seven-member team across four sprints, improving sprint task completion from 85% to 100%.",
    ],
    facts: [{value: "7", label: "team members"}, {value: "4", label: "sprints"}, {value: "85 → 100%", label: "sprint task completion"}],
    url: "https://github.com/PPL-C-Equitek", linkLabel: "GitHub organization", visual: "generator", featured: true, hasCaseStudy: true,
    context: "A Universitas Indonesia team project connecting an LLM-assisted workflow to standardized data delivery. The technical work connects input files, generation requests, downloadable outputs, and persistent session history.",
    limitations: "The linked source is the team's GitHub organization. The sprint figures describe team delivery, rather than application performance. A public demo and product usage measurements are not included.",
  },
  {
    slug: "sobat-tani", title: "Sobat Tani", subtitle: "Designing a Smarter Agriculture Experience for Indonesian Farmers", number: "02", period: "",
    summary: "A user-centered smart agriculture application concept designed to help farmers make better decisions throughout the farming process, from crop planning and plant care to market insights and agricultural resources.",
    introduction: "Sobat Tani is a mobile application prototype designed around Indonesian farmers' daily needs across crop planning, market insights, plant disease detection, agricultural education, and support services.",
    focus: "UX Research · Product Design · Usability Testing",
    tags: ["Figma", "UX Research", "Product Design"],
    contributions: [
      "Gathered and synthesized insights from interviews with agricultural stakeholders and a survey of 23 farmers.",
      "Designed user flows, information architecture, low-fidelity and high-fidelity Figma prototypes, and a dedicated design system.",
      "Evaluated the prototype through task-based usability testing with 3 farmer users and a System Usability Scale (SUS) survey of 11 respondents (82.27 average score).",
    ],
    url: "https://www.figma.com/proto/64o7XdgznEDogBDduskwBA/Sobat-Tani---ITTODAY?page-id=386%3A1313&node-id=386-1314&p=f&viewport=-5%2C37%2C0.25&t=3wL48yilGKPPbjxU-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=386%3A1314", linkLabel: "Figma Prototype", visual: "mobile", featured: true, hasCaseStudy: true,
    context: "A user-centered smart agriculture mobile application concept designed using the five-stage Design Thinking methodology.",
    limitations: "",
  },
  {
    slug: "si-kecil", title: "SI Kecil", subtitle: "Designing a Connected Learning Experience for Early Childhood Education", number: "03", period: "",
    summary: "A user-centered mobile application prototype designed to make early childhood learning more engaging while helping parents and teachers monitor children's learning progress through an integrated platform.",
    introduction: "SI Kecil combines interactive educational activities for young children with automated progress reporting and parent-teacher connectivity inside one integrated mobile application prototype.",
    focus: "UX Research · Product Design · Usability Testing",
    tags: ["Figma", "UX Research", "Product Design"],
    contributions: [
      "Conducted user research with parents and PAUD teachers and synthesized insights into personas, journey maps, task analyses, and information architecture.",
      "Designed low-fidelity wireframes, high-fidelity Figma interfaces, and a role-tailored design system for children and companion accounts.",
      "Evaluated the prototype via task-based usability testing (5 participants) and SUS evaluation (85/100 across 16 respondents), implementing 14 documented refinements.",
    ],
    url: "https://www.figma.com/proto/uiwfKSxhM0Z3lJfxaCxqRf/SI-KECIL-v2?node-id=864-3139&p=f&t=dURaqDlbKz1w1u8T-0&scaling=scale-down&content-scaling=fixed&page-id=864%3A3113&starting-point-node-id=864%3A3114", linkLabel: "Figma Prototype", visual: "mobile", featured: true, hasCaseStudy: true,
    context: "A user-centered early childhood education mobile application prototype designed for children, parents, and PAUD teachers.",
    limitations: "",
  },
  {
    slug: "raise", title: "RAISE", subtitle: "AI-Powered Cumulative Exposure Assessment for Occupational Disease Prevention", number: "04", period: "",
    summary: "An AI-powered workplace safety solution designed to monitor workers' posture, assess cumulative ergonomic exposure, and support preventive actions against occupational diseases.",
    introduction: "RAISE (Risk Awareness and Intelligent Safety Evaluation) combines computer vision posture monitoring with cumulative exposure analysis and interactive HSE dashboards.",
    focus: "Product Ownership · Frontend Engineering · Computer Vision",
    tags: ["React", "TypeScript", "Vite", "FastAPI", "YOLO Pose", "PyTorch", "OpenCV"],
    contributions: [
      "Led product ownership and a four-member cross-functional team through a seven-hour hackathon sprint.",
      "Built interactive HSE dashboards, camera monitoring interfaces, and cumulative exposure visualizations in React and TypeScript.",
      "Integrated the frontend with an AI-powered computer vision processing workflow using FastAPI, YOLO Pose, PyTorch, and OpenCV.",
    ],
    url: "https://github.com/rafliesa/safora", linkLabel: "GitHub", visual: "web", featured: true, hasCaseStudy: true,
    context: "An AI-powered workplace safety prototype built during a seven-hour hackathon sprint to support occupational disease prevention.",
    limitations: "",
  },
  {
    slug: "udehnih", title: "Udehnih", subtitle: "Building an Integrated E-Learning and Course Management Platform", number: "05", period: "Apr – Jun 2025",
    summary: "A web-based learning platform that connects students, tutors, and administrators through integrated course management, enrollment, payment processing, and user support workflows.",
    introduction: "Udehnih is an e-learning platform built with Java, Spring Boot, PostgreSQL, Thymeleaf, and Tailwind CSS, connecting students, tutors, and staff in one modular system.",
    focus: "Backend Developer · Java · Spring Boot · PostgreSQL",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Thymeleaf", "Tailwind CSS"],
    contributions: [
      "Implemented the Report CRUD module with five REST API endpoints, validation, and status-based modification restrictions.",
      "Contributed to shared JWT-based authentication, authorization, and layered backend architecture.",
      "Applied TDD and SonarQube quality checks, achieving over 95% test coverage for the Report module and ~90% across the overall project.",
    ],
    facts: [{value: "95%+", label: "feature test coverage"}, {value: "~90%", label: "project test coverage"}, {value: "5", label: "Report API endpoints"}],
    url: "https://github.com/Udehnih-a18/udehnih", linkLabel: "Source repository", visual: "learning", featured: true, hasCaseStudy: true,
    context: "A modular monolithic e-learning web application uniting course management, enrollment, payment verification, reviews, and reporting.",
    limitations: "",
  },
  {
    slug: "sovita-mobile", title: "Sovita Mobile", subtitle: "Discover Local Souvenirs, Create Unforgettable Memories", number: "06", period: "Nov – Dec 2024",
    summary: "A mobile application designed to help travelers discover and explore local souvenir products across Denpasar, Bali, through personalized recommendations, product discovery, and community-driven features.",
    introduction: "SOVITA (Souvenir Kita) brings souvenir discovery, category filtering, personalized recommendations, product reviews, wishlist, shopping cart, community forum, and promotions into one Flutter mobile application.",
    focus: "Mobile Developer · Product Review & Rating Module",
    tags: ["Flutter", "Dart", "Django REST API"],
    contributions: [
      "Implemented the Product Review & Rating module allowing authenticated users to submit feedback and rate specific souvenir products.",
      "Integrated the review workflow with the Django REST API using HTTP requests, JSON data models, and asynchronous FutureBuilder rendering.",
      "Collaborated across a 6-member team delivering 6 functional modules and 1 public app release on Microsoft App Center.",
    ],
    url: "https://github.com/souvenir-kita/sovita-mobile", linkLabel: "Source repository", visual: "mobile", featured: true, hasCaseStudy: true,
    context: "A mobile application helping travelers discover and compare local souvenirs in Denpasar, Bali.",
    limitations: "",
  },
  {
    slug: "sovita-web", title: "Sovita Web", subtitle: "The web chapter of Sovita.", number: "07", period: "Sep – Oct 2024",
    summary: "The web application in the Sovita project series, built with Django and Python.", introduction: "", focus: "Universitas Indonesia project", tags: ["Django", "Python"], contributions: [],
    url: "https://github.com/souvenir-kita/sovita", linkLabel: "Source repository", visual: "web", featured: false, hasCaseStudy: false,
    context: "", limitations: "",
  },
];

export type Role = {id: string; title: string; organization: string; period: string; type: string; summary: string; bullets: string[]};

export const experience: Role[] = [
  {id: "bni-ai-researcher-intern", title: "AI Researcher Intern", organization: "Bank Negara Indonesia", period: "Jul – Dec 2026", type: "Internship", summary: "Graph-based AML research, exploring financial crime detection under cross-bank data-sharing constraints.", bullets: [
    "Contribute to anti-money laundering research using Graph Neural Networks to investigate potentially suspicious financial transactions.",
    "Conduct literature reviews, exploratory data analysis, and experimental design for GNN and Federated Learning approaches.",
    "Implement and evaluate GAT with equal-client FedAvg, a transaction-only MLP with FedAvg, and a local-only GAT across five random seeds.",
    "Develop a V-MEGA prototype to explore directed, edge-conditioned multigraph learning.",
  ]},
  {id: "ui-teaching-assistant", title: "Teaching Assistant", organization: "Faculty of Computer Science, Universitas Indonesia", period: "Aug 2024 – Present", type: "Seasonal teaching", summary: "Teaching Linear Algebra and Introduction to Digital System, with two appointments coordinating Linear Algebra teaching assistants.", bullets: ["Coordinator of Teaching Assistants — Linear Algebra, odd semester 2026/2027 and even semester 2025/2026.","Teaching Assistant — Linear Algebra, odd semester 2025/2026.","Teaching Assistant — Introduction to Digital System, odd semester 2024/2025: developed sequential-circuit tutorials, assessed assignments and labs for 15 participants, and collaborated on assignment and lab design."]},
  {id: "ristek-netsos-member", title: "Network, Security & Operating System Member", organization: "RISTEK Fasilkom UI", period: "Mar 2026 – Present", type: "Student organization", summary: "Hands-on cybersecurity training, CTF competitions, and reverse engineering challenge authoring.", bullets: ["Completed internal training across digital forensics, web and binary exploitation, cryptography, reverse engineering, blockchain, boot2root, penetration testing, incident response, and malware and threat analysis.","Authored three reverse engineering challenges: two for BOBOL RISTEK and one for PEKAN RISTEK.","Contributed six solved challenges to the NetSOS RISTEK team's 62nd-place finish among 589 teams in Hack The Box's Project Nightfall."]},
];

export const community: (Role & {published?: boolean})[] = [
  {id:"toska-socialization-coordinator",title:"Coordinator of Socialization",organization:"TOSKA KEMAS UI",period:"Aug 2024 – Feb 2025",type:"Education outreach",summary:"Led university outreach and mentoring across South Sumatra, reaching more than 10,000 high school students.",bullets:["Coordinated two sub-coordinators and 11 staff members in the Socialization and Mentoring divisions.","Established communication channels with more than 50 schools and supervised more than 40 individuals involved in outreach.","Organized a three-day mentoring program on university adaptation, CV writing, and scholarship essays for 100 participants."]},
  {id:"siwak-ng-project-officer",title:"Project Officer",organization:"SIWAK-NG",period:"Sep – Dec 2024",type:"Education & leadership",summary:"Led a 33-person organizing committee and developed the event's concepts and operational plans.",bullets:["Held accountability for the performance of 33 organizing-committee staff members.","Achieved participation from over 53% of new Muslim students.","More than 28% of attendees enrolled in the follow-up mentoring program."]},
  {id:"pekan-ristek-problem-setter",title:"Problem Setter",organization:"PEKAN RISTEK",period:"2026",type:"CTF challenge authoring",summary:"Authored one reverse engineering challenge for a university-wide CTF competition at Universitas Indonesia.",bullets:[]},
  {id:"bobol-ristek-problem-setter",title:"Problem Setter",organization:"BOBOL RISTEK",period:"2026",type:"CTF challenge authoring",summary:"Authored two reverse engineering challenges for a beginner-friendly CTF learning platform.",bullets:[]},
  {id:"compfest-sponsorship-expert",title:"Expert of Sponsorship",organization:"COMPFEST",period:"Feb – Dec 2025",type:"Sponsorship",summary:"Supported sponsorship strategy, staff coordination, and the complete partnership process for a corporate sponsor.",bullets:["Collaborated with two managers, two division heads, and two fellow experts on sponsorship outreach.","Supported staff performance, task clarity, and alignment with sponsorship strategies.","Managed a confirmed corporate partnership, including the MoU, deliverables, and professional relationship."]},
  {id:"ddp0-mentor",title:"Programming Mentor",organization:"Dasar-Dasar Pemrograman 0",period:"Jul – Sep 2024",type:"Education",summary:"Taught foundational Python programming to three mentees and supported their transition into first-semester coursework.",bullets:["Evaluated progress through weekly assessments, mini-quizzes, and lab assignments.","Helped mentees adapt to Foundation of Programming 1."]},
  {id:"compfest-sponsorship-staff",title:"Staff of Sponsorship",organization:"COMPFEST 16",period:"Apr 2024 – Present",type:"Sponsorship",summary:"Approached potential sponsors and supported partnership pitching and revenue targets.",bullets:["Approached more than 50 companies for sponsorship partnerships.","Conducted pitching sessions and collaborated with two coordinators and nine fellow staff members."],published:false},
  {id:"betis-quantitative-tutor",title:"Quantitative Reasoning Tutor",organization:"BETIS Fasilkom UI",period:"Feb – May 2024",type:"Education",summary:"Served as a Pengetahuan Kuantitatif tutor at BETIS Fasilkom UI.",bullets:[]},
  {id:"toska-socialization-staff",title:"Staff of Socialization",organization:"TOSKA KEMAS UI",period:"Oct 2023 – Feb 2024",type:"Education outreach",summary:"Supported school outreach logistics and coordination across South Sumatra.",bullets:["Assisted technical aspects of offline outreach, coordinated with more than 10 schools, and used participant feedback to support execution."]},
];
export const otherOrganizations: { id: string; title: string; organization: string; period: string }[] = [];
export const education = {school:"Universitas Indonesia",degree:"Undergraduate · Computer Science",period:"Aug 2023 – Present",gpa:"3.66 / 4.00",courses:["Software Engineering","Software Engineering Project","Databases","Advanced Programming","Web Application Architecture","Computer Networks","Operating Systems","Security-Driven Software Development"]};

export const achievements = [
  {id: "htb-nightfall", title: "62nd of 589 teams", event: "Hack The Box · Project Nightfall", label: "International CTF", year: "2026", detail: "Solved six challenges with the NetSOS RISTEK team."},
  {id: "codex-hackathon", title: "Top 30", event: "Sea × OpenAI Codex Hackathon Indonesia", label: "National hackathon", year: "2026", detail: "National placement in the 2026 hackathon."},
  {id: "arkavidia", title: "Honorable Mention · 4th Place", event: "ARKAVIDIA 10.0 CTF", label: "National CTF", year: "2026", detail: "National competition recognition."},
  {id: "ittoday", title: "Finalist", event: "ITTODAY Capture the Flag", label: "National CTF", year: "2026", detail: "Finalist recognition."},
  {id: "recursion", title: "Finalist", event: "RECURSION 2.0 Capture the Flag", label: "National CTF", year: "2026", detail: "Finalist recognition."},
];

export const capabilities = [
  {number: "01", title: "Software engineering", text: "From backend services to the interfaces people use.", skills: ["Django & DRF", "Spring Boot", "Next.js", "TypeScript", "Flutter", "PostgreSQL", "Docker & AWS"], href: "/projects"},
  {number: "02", title: "Security & investigation", text: "Learning by investigating, competing, and building challenges.", skills: ["CTF practice", "Reverse engineering", "Digital forensics", "Web exploitation", "Challenge authoring"], href: "/#highlights"},
  {number: "03", title: "AI & collaboration", text: "Researching ideas and helping teams move them forward.", skills: ["Graph neural networks", "Federated learning", "Experimental design", "Agile delivery", "Teaching & mentoring"], href: "/#experience"},
];

