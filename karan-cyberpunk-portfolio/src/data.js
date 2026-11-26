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
    "Java Full Stack Developer with a strong foundation in Core Java, Advanced Java, OOP, Collections Framework, JDBC, Servlets, JSP, Spring Boot, Hibernate, and RESTful API development. Skilled in backend development, SQL database integration, and web application development using React.js and JavaScript.",
  location: "MUMBAI . INDIA",
  availability: "OPEN TO ENTRY-LEVEL JAVA DEVELOPER ROLES"
};

export const skills = [
  { group: "Programming", items: ["Java", "JavaScript"] },
  { group: "Java ecosystem", items: ["Core Java", "Advanced Java", "OOP", "Collections", "JDBC", "Servlets", "JSP", "Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "REST APIs"] },
  { group: "Databases", items: ["Oracle SQL", "PostgreSQL"] },
  { group: "Frontend", items: ["React.js", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Tools & platforms", items: ["Eclipse IDE", "VS Code", "Postman", "Git", "GitHub", "Maven", "pgAdmin 4", "Render", "Vercel"] }
];

export const projects = [
  {
    number: "01",
    name: "CINEBOOK",
    category: "MOVIE TICKET BOOKING PLATFORM",
    description: "A full-stack movie ticket booking application with movie browsing, showtime selection, and seat booking.",
    details: [
      "JWT authentication with role-based access for Admin and Customer users.",
      "REST APIs to manage movies, theatres, shows, seats, and bookings."
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "PostgreSQL", "React.js"],
    accent: "cyan",
    github: "https://github.com/KaranC-DEV/Online-Ticket-Booking-System.git",
    live: "https://online-ticket-booking-system-cinebo.vercel.app/"
  },
  {
    number: "02",
    name: "CONNECTIFY",
    category: "REAL-TIME CHAT APPLICATION",
    description: "A full-stack chat application supporting private messaging, group chats, and user connections using Spring Boot and React.js.",
    details: [
      "JWT authentication, REST APIs, and real-time messaging using Spring Security, WebSocket, and STOMP.",
      "PostgreSQL persistence; deployed using Render, Neon, and Vercel."
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "WebSocket", "STOMP", "Spring Data JPA", "Hibernate", "PostgreSQL", "React.js"],
    accent: "pink",
    github: "https://github.com/KaranC-DEV/Connectify.git",
    live: "https://connectify-chatter-react-frontend.vercel.app/"
  },
  {
    number: "03",
    name: "LINK-FORGE",
    category: "URL SHORTENING APPLICATION",
    description: "A full-stack URL shortening application that generates short URLs and redirects users to their original links.",
    details: [
      "REST APIs with PostgreSQL, Spring Data JPA, and Hibernate for URL storage and retrieval.",
      "Spring Security and JWT authentication/authorization for protected endpoints; React.js and Material UI frontend."
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "PostgreSQL", "React.js", "Material UI", "REST APIs"],
    accent: "lime",
    github: "https://github.com/KaranC-DEV/Link-Forge.git",
    live: ""
  }
];

export const experience = [
  {
    date: "FEB 2026",
    title: "Full Stack Java Development Training",
    company: "QSpiders",
    description: "Professional training in Core Java, Advanced Java, JDBC, Servlets, JSP, Spring Boot, Hibernate, SQL, HTML, CSS, JavaScript, and React.js. Practiced REST API development, database integration, and full-stack application development."
  },
  {
    date: "NOV 2024",
    title: "Web Developer Intern",
    company: "NS.Media",
    description: "Contributed to frontend development using React.js, HTML, CSS, and JavaScript; collaborated on website design and user experience improvements, and troubleshot code issues."
  }
];

export const education = [
  { period: "2022 — 2026", degree: "Bachelor of Engineering", subject: "Computer Engineering", institute: "Mumbai University", result: "CGPA 7.66 / 10 · 68.08%" },
  { period: "2022", degree: "Class 12", subject: "Maharashtra Board", institute: "Higher Secondary Education", result: "69%" },
  { period: "2020", degree: "Class 10", subject: "Maharashtra Board", institute: "Secondary Education", result: "91%" }
];
