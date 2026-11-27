export const profile = {
  name: "Karan Chauhan",
  firstName: "Karan",
  lastName: "Chauhan",
  role: "Java Full Stack Developer",
  email: "chauhankaran2106@gmail.com",
  phone: "+91 9960944271",
  githubLabel: "KaranC-DEV",
  githubUrl: "https://github.com/KaranC-DEV",
  linkedinLabel: "karanchauhan-dev",
  linkedinUrl: "https://www.linkedin.com/in/karanchauhan-dev",
  summary:
    "Java Full Stack Developer with a strong foundation in Core Java, Advanced Java, OOP, Collections Framework, JDBC, Servlets, JSP, Spring Boot, Hibernate, and RESTful API development. Skilled in backend development, SQL database integration, and web application development using React.js and JavaScript. Seeking an entry-level Java Developer role to contribute to scalable applications and deliver maintainable software solutions.",
  location: "MUMBAI · INDIA",
  availability: "OPEN TO ENTRY-LEVEL JAVA DEVELOPER ROLES",
};

export const skills = [
  {
    group: "Languages",
    items: ["Java", "JavaScript"],
  },
  {
    group: "Technologies",
    items: [
      "Core Java",
      "Advanced Java",
      "OOP",
      "Collections Framework",
      "JDBC",
      "Servlets",
      "JSP",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate",
      "ORM",
      "REST APIs",
      "Agile",
      "SDLC",
    ],
  },
  {
    group: "Databases",
    items: ["Oracle SQL", "PostgreSQL"],
  },
  {
    group: "Frontend Technologies",
    items: ["React.js", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
  },
  {
    group: "Tools & Platforms",
    items: [
      "Eclipse IDE",
      "VS Code",
      "Postman",
      "Git",
      "GitHub",
      "Maven",
      "pgAdmin 4",
      "Render",
      "Vercel",
      "Neon DB",
    ],
  },
];

export const projects = [
  {
    number: "01",
    name: "CINEBOOK",
    category: "MOVIE TICKET BOOKING PLATFORM",
    description:
      "Developed a full-stack movie ticket booking application with movie browsing, showtime selection, and seat booking.",
    details: [
      "Implemented JWT authentication and role-based access for Admin and Customer users.",
      "Built REST APIs for managing movies, theatres, shows, seats, and bookings.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "React.js",
    ],
    accent: "cyan",
    github: "https://github.com/KaranC-DEV/Online-Ticket-Booking-System.git",
    live: "https://online-ticket-booking-system-cinebo.vercel.app/",
  },
  {
    number: "02",
    name: "CONNECTIFY",
    category: "REAL-TIME CHAT APPLICATION",
    description:
      "Built a full-stack chat application supporting private messaging, group chats, and user connections using Spring Boot and React.js.",
    details: [
      "Implemented JWT authentication, REST APIs, and real-time messaging using Spring Security, WebSocket, and STOMP.",
      "Integrated PostgreSQL for persistent chat storage and deployed the application using Render, Neon, and Vercel.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring WebSocket",
      "STOMP",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "React.js",
    ],
    accent: "pink",
    github: "https://github.com/KaranC-DEV/Connectify.git",
    live: "https://connectify-chatter-react-frontend.vercel.app/",
  },
  {
    number: "03",
    name: "LINK-FORGE",
    category: "URL SHORTENING APPLICATION",
    description:
      "Developed a full-stack URL shortening application using Java, Spring Boot, and React.js to generate short URLs and redirect users to original links.",
    details: [
      "Built REST APIs with PostgreSQL, Spring Data JPA, and Hibernate for URL storage and retrieval.",
      "Implemented authentication and authorization using Spring Security and JWT to secure protected endpoints, with a React.js and Material UI frontend.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "React.js",
      "Material UI",
    ],
    accent: "lime",
    github: "https://github.com/KaranC-DEV/Link-Forge.git",
    live: "",
  },
];

export const experience = [
  {
    date: "FEB 2026",
    title: "Full Stack Java Development Training",
    company: "QSpiders",
    description:
      "Completed professional training in Core Java, Advanced Java, JDBC, Servlets, JSP, Spring Boot, Hibernate, and SQL. Received hands-on training in frontend development using HTML, CSS, JavaScript, and React.js. Practiced REST API development, database integration, and full-stack application development through practical exercises.",
  },
  {
    date: "NOV 2024",
    title: "Web Developer Intern",
    company: "NS.Media",
    description:
      "Contributed to frontend development using React.js, HTML, CSS, and JavaScript. Collaborated with teams to enhance website design and user experience. Troubleshot and resolved code issues to ensure smooth functionality.",
  },
];

export const education = [
  {
    period: "2022 — 2026",
    degree: "Bachelor of Engineering",
    subject: "Computer Engineering",
    institute: "Mumbai University",
    result: "CGPA 7.66 / 10 · 68.08%",
  },
  {
    period: "2022",
    degree: "Class 12",
    subject: "Maharashtra Board",
    institute: "Higher Secondary Education",
    result: "69%",
  },
  {
    period: "2020",
    degree: "Class 10",
    subject: "Maharashtra Board",
    institute: "Secondary Education",
    result: "91%",
  },
];
