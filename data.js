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
    title: "RevMatch: Car Race Outcome Simulator",
    meta: "Senior Capstone, CMPE 195A | 2026 to Present | React, Java, Spring Boot",
    problem: "Simulates races using driver, car, track, pit, and event factors.",
    detail: "Full stack capstone with a React frontend and Spring Boot REST backend.",
    stack: ["React", "Java", "Spring Boot"],
    link: null,
    role: "Frontend developer (team project)",
    timeline: "2026 to Present",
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
    slug: "claude-ai-testing",
    title: "AI Model Testing: Claude AI",
    meta: "Software Quality Engineering, CMPE 187 | Sep 2026 to Present",
    problem: "Testing Claude AI's image classification on CAPTCHA images.",
    detail: "Designing tests to measure classification accuracy and performance.",
    stack: ["Claude AI", "Test Design", "Image Classification"],
    link: null,
    role: "Software Quality Engineering project",
    timeline: "Sep 2026 to Present",
    overview: "A course project testing Claude AI on CAPTCHA images.",
    challenge: "Measure image-classification accuracy and performance with defined test cases.",
    approach: ["Designing test cases for CAPTCHA images."],
    outcome: "Testing is in progress.",
    learned: "Evaluation is ongoing."
  },
  {
    title: "Movie Rental Database",
    meta: "Oct to Dec 2025 | React + Vite, Spring Boot, MySQL",
    problem: "A full stack app for browsing, renting, and reviewing movies.",
    detail: "React and Vite frontend, Spring Boot REST API, and MySQL database.",
    stack: ["React", "Vite", "Spring Boot", "MySQL", "Redux", "Axios", "Tailwind CSS", "Java"],
    link: { label: "View on GitHub", url: "https://github.com/Jas0nnavarr0/Movie-Rental" },
    role: "Full stack developer (team project)",
    timeline: "Oct to Dec 2025",
    overview: "Users can create accounts, browse movies, rent titles, and leave reviews.",
    challenge: "Coordinate the frontend and backend through clear API contracts and data models.",
    approach: [
      "Built most of the frontend with React and Vite.",
      "Connected the app to Spring Boot REST APIs.",
      "Used MySQL to manage accounts, movies, rentals, and reviews."
    ],
    outcome: "Built the core account, catalog, rental, and review workflows.",
    learned: "Agreeing on API contracts early helped the team work in parallel."
  },
  {
    slug: "lost-and-found-tracker",
    title: "Lost and Found Tracker",
    meta: "Aug to Dec 2025 | Java, Spring Boot, MySQL",
    problem: "A campus tool for reporting and recovering lost items.",
    detail: "Designed REST APIs, authentication flows, and data models for item recovery.",
    stack: ["Java", "Spring Boot", "MySQL", "REST APIs", "JWT", "Spring Security"],
    link: { label: "View on GitHub", url: "https://github.com/Jas0nnavarr0/Lost-and-Found" },
    role: "Project team member",
    timeline: "Aug to Dec 2025",
    overview: "A campus platform for reporting, searching, and claiming lost items.",
    challenge: "Model item status clearly while keeping reporting and searching straightforward.",
    approach: [
      "Translated team requirements into REST API contracts.",
      "Built authentication flows with Spring Security.",
      "Modeled item states from lost to found to claimed.",
      "Presented the architecture to non-technical stakeholders."
    ],
    outcome: "Created a documented backend design for the item recovery workflow.",
    learned: "Presenting the architecture helped clarify technical decisions."
  },
  {
    slug: "movie-recommendation-generator",
    title: "Movie Recommendation Generator",
    meta: "Oct to Dec 2025 | React, Vite, Redux, Tailwind CSS, Spring Boot, MySQL",
    problem: "Recommends movies by genre.",
    detail: "Interactive web application built with React, Vite, Redux, Tailwind CSS, Spring Boot, and MySQL.",
    stack: ["React", "Vite", "Redux", "Tailwind CSS", "Spring Boot", "MySQL"],
    link: null,
    role: "Project",
    timeline: "Oct to Dec 2025",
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
    problem: "A responsive portfolio built with HTML, CSS, and JavaScript.",
    detail: "Features scroll reveals, animated counters, and interactive project details.",
    stack: ["JavaScript", "HTML", "CSS", "IntersectionObserver API", "GitHub Pages"],
    link: { label: "You\u2019re looking at it", url: "#" },
    role: "Solo project",
    timeline: "Ongoing",
    overview: "This site presents my projects, experience, and education in a responsive layout.",
    challenge: "Keep the portfolio easy to maintain without a build step.",
    approach: [
      "Used IntersectionObserver for scroll-triggered reveals.",
      "Built project details into the page without a separate router.",
      "Used CSS variables to keep colors and styling consistent."
    ],
    outcome: "A lightweight site that runs without a build step.",
    learned: "Progressive enhancement keeps core content accessible when scripts are unavailable."
  },
  {
    slug: "autonomous-small-robot",
    title: "Autonomous Small Robot",
    meta: "Aug 2023 to Dec 2024 | C, VEX Cortex Microcontroller",
    problem: "A sensor based robot that navigates and avoids obstacles.",
    detail: "Programmed in C on a VEX Cortex microcontroller.",
    stack: ["C", "VEX Cortex", "Sensor Integration", "Motor Control", "Embedded Systems"],
    link: null,
    role: "Programmer (team project)",
    timeline: "Aug 2023 to Dec 2024",
    overview: "A VEX Cortex robot programmed to navigate and avoid obstacles using onboard sensors.",
    challenge: "Sensor noise and motor variation made behavior inconsistent between test runs.",
    approach: [
      "Programmed sensor-based movement and collision detection in C.",
      "Tested and adjusted motion algorithms over repeated runs.",
      "Tuned sensor thresholds to improve speed and accuracy."
    ],
    outcome: "Improved the robot's navigation speed and accuracy through testing.",
    learned: "Hardware testing requires accounting for sensor and motor variation."
  }
];

const EXPERIENCE = [
  {
    title: "Customer Service Associate",
    org: "Home Depot, Gilroy, CA",
    dates: "May 2025 to Present",
    points: [
      "Resolve POS and checkout issues during busy shifts.",
      "Coordinate with inventory staff to find unavailable and frequently requested items.",
      "Track stock and coordinate replenishment with floor staff."
    ]
  },
  {
    title: "Starter & Cart Barn Attendant & Grounds Keeper",
    org: "Eagle Ridge Golf Course, Gilroy, CA",
    dates: "June 2023 to January 2025",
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
      "Relevant coursework: Data Structures and Algorithms, Programming Methodology, Discrete Mathematics, Calculus I to III, Physics I to II."
    ]
  },
  {
    title: "Amazon Junior Software Developer Professional Certificate",
    org: "Issued via Coursera",
    dates: "Fall 2025",
    points: [
      "Full stack Java development with Spring Boot and SQL, SDLC, OOP, responsive web design, and generative AI tools."
    ]
  }
];
