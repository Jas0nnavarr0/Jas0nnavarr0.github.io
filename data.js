// ============================================
// EDIT THIS FILE to update your site content.
// Projects, experience, and education all live here.
// Adding a new project: copy one object in PROJECTS,
// give it a unique "slug", fill in the fields, and it
// automatically gets its own case-study page.
// ============================================
const PROJECTS = [
  {
    slug: "revmatch-race-simulator",
    title: "RevMatch - Car Race Outcome Simulator",
    meta: "Senior Capstone (CMPE 195A) | 2026 - Present | React, Java, Spring Boot",
    problem: "Simulates race outcomes using driver skill, car performance, track conditions, pit strategy, and random events.",
    detail: "Full-stack capstone with a React frontend and Spring Boot REST backend.",
    stack: ["React", "Java", "Spring Boot"],
    link: null,
    role: "Frontend developer (team project)",
    timeline: "2026 - Present",
    overview: "A capstone simulator for comparing race outcomes across drivers, cars, tracks, pit strategies, and random events.",
    challenge: "Race inputs and results need data models that support repeatable comparisons.",
    approach: [
      "Developed most of the React frontend.",
      "Integrated the frontend with a Spring Boot REST backend to run simulations and display results.",
      "Designing data models for drivers, tracks, and race results."
    ],
    outcome: "The project is in development.",
    learned: "The project is ongoing."
  },
  {
    slug: "gemini-model-testing",
    title: "AI Model Testing - Google Gemini",
    meta: "Software Quality Engineering (CMPE 187) | Sep 2026 - Present",
    problem: "Evaluating Gemini's image-classification accuracy and performance on CAPTCHA-style images.",
    detail: "Designing test cases for image classification accuracy and performance.",
    stack: ["Google Gemini", "Test Design", "Image Classification"],
    link: null,
    role: "Software Quality Engineering project",
    timeline: "Sep 2026 - Present",
    overview: "A course project testing Google Gemini on CAPTCHA-style images.",
    challenge: "Measure image-classification accuracy and performance with defined test cases.",
    approach: ["Designing test cases for CAPTCHA-style images."],
    outcome: "Testing is in progress.",
    learned: "Evaluation is ongoing."
  },
  {
    title: "Movie Rental Database",
    meta: "Oct \u2013 Dec 2025 - React + Vite, Spring Boot, MySQL",
    problem: "Built a full-stack rental platform so users have one place to browse, rent, and review movies.",
    detail: "React + Vite frontend, Spring Boot backend, MySQL database. Users create accounts, browse a catalog, rent titles, and leave reviews.",
    stack: ["React", "Vite", "Spring Boot", "MySQL", "Redux", "Axios", "Tailwind CSS"],
    link: { label: "View on GitHub", url: "https://github.com/Jas0nnavarr0/Movie-Rental" },
    role: "Full-stack developer (team project)",
    timeline: "Oct \u2013 Dec 2025",
    overview: "A full-stack web application that lets users create accounts, browse a movie catalog, rent titles, and leave reviews - built to practice a complete client-to-database pipeline rather than a single layer in isolation.",
    challenge: "The team needed a frontend that felt responsive and modern while staying decoupled from a Java backend, plus a data model that could handle accounts, rental status, and reviews without getting tangled.",
    approach: [
      "Built the frontend in React + Vite for fast local iteration, using Redux for shared auth/rental state and Tailwind for consistent styling.",
      "Used Axios to handle all REST calls to the Spring Boot backend, with React Router managing client-side navigation between catalog, account, and review views.",
      "Designed the MySQL schema around three core entities - users, movies, and rentals - with reviews tied to a completed rental to keep data honest."
    ],
    outcome: "A working end-to-end app covering account creation, browsing, renting, and reviewing - the full loop a real rental platform needs, scoped for one semester.",
    learned: "Agreeing on API contracts early let frontend and backend work run in parallel instead of blocking each other - a lesson in team coordination I didn\u2019t expect from a code project."
  },
  {
    slug: "lost-and-found-tracker",
    title: "Lost & Found Tracker",
    meta: "Aug \u2013 Dec 2025 - Java, Spring Boot, MySQL",
    problem: "Addressed a real campus pain point: no centralized way for students to recover lost items.",
    detail: "Translated functional requirements into REST APIs, authentication flows, and database models. Presented the technical architecture to non-technical stakeholders.",
    stack: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    link: { label: "View on GitHub", url: "https://github.com/Jas0nnavarr0/Lost-and-Found" },
    role: "Backend developer & technical liaison",
    timeline: "Aug \u2013 Dec 2025",
    overview: "A full-stack campus tool for reporting and recovering lost items, built after noticing how scattered the existing process was - mostly group chats and bins nobody checked.",
    challenge: "Different stakeholders described \u2018lost and found\u2019 differently, and the team needed auth and data models that matched how people would actually report and search for items.",
    approach: [
      "Turned loosely defined functional requirements into concrete REST API contracts before writing implementation code.",
      "Built auth flows so reports could be tied to a real user without making the system feel burdensome for a quick submission.",
      "Modeled item state as lost \u2192 found \u2192 claimed rather than simple storage, so the data could support search and matching later.",
      "Presented the architecture and workflows to non-technical stakeholders, translating schema and API decisions into plain language."
    ],
    outcome: "A working system with a clear item-status lifecycle and documentation that non-technical stakeholders could follow and sign off on.",
    learned: "Presenting technical decisions to a non-technical audience forced clarity in my own thinking that writing code alone never would - a skill that maps directly to explaining software to customers."
  },
  {
    slug: "movie-recommendation-generator",
    title: "Movie Recommendation Generator",
    meta: "Oct 2025 - Dec 2025 | React, Vite, Redux, Tailwind CSS, Spring Boot, MySQL",
    problem: "Recommends movies based on user-selected genres.",
    detail: "Interactive web application built with React, Vite, Redux, Tailwind CSS, Spring Boot, and MySQL.",
    stack: ["React", "Vite", "Redux", "Tailwind CSS", "Spring Boot", "MySQL"],
    link: null,
    role: "Project",
    timeline: "Oct 2025 - Dec 2025",
    overview: "An interactive web application that recommends movies based on selected genres.",
    challenge: "Presenting relevant movie recommendations as users select genres.",
    approach: [
      "Built an interactive interface using React and Vite.",
      "Used event-driven interactions and DOM updates to display recommendations."
    ],
    outcome: "The application recommends movies based on selected genres.",
    learned: "Practiced frontend development and event-driven programming."
  },
  {
    slug: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    meta: "JavaScript, HTML, CSS",
    problem: "Designed to be easy to navigate and update as projects and experience grow.",
    detail: "Built with a focus on accessibility, visual consistency, and clean structure across devices.",
    stack: ["JavaScript", "HTML", "CSS"],
    link: { label: "You\u2019re looking at it", url: "#" },
    role: "Solo project",
    timeline: "Ongoing",
    overview: "The site you\u2019re on right now - rebuilt to separate content from structure so it stays easy to update between job applications.",
    challenge: "Avoiding a generic template feel while keeping the codebase simple enough to maintain solo.",
    approach: [
      "Split content (data.js) from structure (HTML) from styling (CSS) so updates rarely touch more than one file.",
      "Built a consistent \u2018pitch sheet\u2019 visual system that ties projects, experience, and education together.",
      "Added scroll-triggered reveals and a page-load sequence to make the site feel considered without overdoing the motion."
    ],
    outcome: "A maintainable, distinctive personal site that doubles as a working example of frontend craft in interviews.",
    learned: "Treating my own portfolio like a real client project - with a design system and content/structure separation - was a good forcing function."
  },
  {
    slug: "autonomous-small-robot",
    title: "Autonomous Small Robot",
    meta: "Aug 2023 \u2013 Dec 2024 - C, VEX Cortex Microcontroller",
    problem: "Programmed an autonomous robot to navigate and avoid collisions using onboard sensors.",
    detail: "Tested, debugged, and iterated on motion algorithms to improve speed and accuracy over multiple build cycles.",
    stack: ["C", "VEX Cortex", "Sensor Integration", "Motor Control"],
    link: null,
    role: "Programmer (team project)",
    timeline: "Aug 2023 \u2013 Dec 2024",
    overview: "An autonomous robot on the VEX Cortex platform, programmed to navigate a course and avoid collisions using onboard sensors rather than remote control.",
    challenge: "Sensor noise and inconsistent motor response meant the same code could behave differently run-to-run, making \u2018working\u2019 code a moving target.",
    approach: [
      "Wrote motion and navigation logic in C, integrating sensor input directly into movement decisions rather than a fixed path.",
      "Ran repeated test cycles to isolate whether issues came from sensor calibration, motor control, or logic - adjusting one variable at a time.",
      "Iterated on collision-detection thresholds across multiple build cycles to balance reaction speed against false positives."
    ],
    outcome: "A robot that navigated and avoided obstacles autonomously with meaningfully improved accuracy after iterative testing.",
    learned: "First real exposure to the gap between code that\u2019s logically correct and a system that behaves reliably in the physical world - a lesson in testing discipline that has stuck."
  }
];

const EXPERIENCE = [
  {
    title: "Customer Service Associate",
    org: "Home Depot, Gilroy, CA",
    dates: "May 2025 \u2013 Present",
    points: [
      "Resolve POS and checkout issues during busy shifts.",
      "Coordinate with inventory staff to locate out-of-stock and high-demand items.",
      "Track stock and coordinate replenishment with floor staff."
    ]
  },
  {
    title: "Starter & Cart Barn Attendant & Grounds Keeper",
    org: "Eagle Ridge Golf Course, Gilroy, CA",
    dates: "June 2023 \u2013 Jan 2025",
    points: [
      "Managed cart operations and supported Pro Shop staff.",
      "Maintained range equipment and coordinated tee times for 50+ daily players.",
      "Supported daily cart, range, and facility operations."
    ]
  },
  {
    title: "President",
    org: "Nu Alpha Kappa Fraternity, Alpha Chapter, SJSU",
    dates: "",
    points: ["Led chapter operations and weekly meetings; previously served as Social Chair and Fundraising Chair."]
  }
];

const EDUCATION = [
  {
    title: "B.S. Software Engineering",
    org: "San Jos\u00e9 State University, San Jos\u00e9, CA",
    dates: "Expected May 2027",
    points: [
      "Relevant coursework: Data Structures and Algorithms, Programming Methodology, Discrete Mathematics, Calculus I-III, Physics I-II."
    ]
  },
  {
    title: "Amazon Junior Software Developer Professional Certificate",
    org: "Issued via Coursera",
    dates: "Fall 2025",
    points: [
      "Full-stack Java development with Spring Boot and SQL, SDLC, OOP, responsive web design, and generative AI tools."
    ]
  }
];
