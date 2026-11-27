import React, { Suspense, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Terminal,
  Cpu,
  Code2,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import CityScene from "./components/CityScene.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import { profile, skills, projects, experience, education } from "./data.js";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Header() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Experience", "Contact"];
  return (
    <header className="header">
      <a className="brand" href="#home" aria-label="Karan Chauhan home">
        <span className="brand-mark">&lt;</span>KC
        <span className="brand-mark">/&gt;</span>
        <b>.</b>
      </a>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            <small>0{i + 1}</small>
            {link}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a
          className="resume-header"
          href="/Karan_Chauhan_Java_Developer_Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          VIEW RESUME
        </a>
        <a className="header-cta" href={`mailto:${profile.email}`}>
          LET'S CONNECT <ArrowUpRight size={15} />
        </a>
      </div>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  const [glitch, setGlitch] = useState(false);
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            <span className="pulse-dot" />
            {profile.availability}
          </motion.div>
          <motion.div
            className="terminal-line"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            <Terminal size={15} />{" "}
            <span>
              INITIALIZING_DEVELOPER_PROFILE
              <span className="terminal-cursor">_</span>
            </span>
          </motion.div>
          <motion.h1
            className={glitch ? "hero-name glitch active" : "hero-name glitch"}
            data-text={`${profile.firstName.toUpperCase()} ${profile.lastName.toUpperCase()}`}
            onMouseEnter={() => setGlitch(true)}
            onMouseLeave={() => setGlitch(false)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
          >
            <span>{profile.firstName.toUpperCase()}</span>
            <span className="name-second">
              {profile.lastName.toUpperCase()}
              <i>_</i>
            </span>
          </motion.h1>
          <motion.div
            className="role-line"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.35 }}
          >
            <span className="role-bar" /> FULL STACK JAVA DEVELOPER
          </motion.div>
          <motion.p
            className="hero-description"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.45 }}
          >
            Building <strong>scalable backend systems</strong> and crafting
            interactive web experiences with Java, Spring Boot & React.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.55 }}
          >
            <a className="btn btn-primary" href="#projects">
              EXPLORE MY WORK <ArrowUpRight size={17} />
            </a>
            <a
              className="btn btn-ghost"
              href="/Karan_Chauhan_Java_Developer_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              VIEW RESUME <ExternalLink size={16} />
            </a>
            <a
              className="btn btn-resume-download"
              href="/Karan_Chauhan_Java_Developer_Resume.pdf"
              download="Karan_Chauhan_Resume.pdf"
            >
              DOWNLOAD PDF <ArrowDown size={16} />
            </a>
          </motion.div>
          <motion.div
            className="hero-socials"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.65 }}
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <span className="social-rule" />
            <span>{profile.location}</span>
          </motion.div>
        </div>
        <div className="hero-visual">
          <div className="hero-scene">
            <Suspense
              fallback={
                <div className="scene-fallback">LOADING PROJECT CITY...</div>
              }
            >
              <CityScene />
            </Suspense>
          </div>
          <div className="visual-label visual-label-top">
            <span className="hud-cross">+</span> PROJECT SHOWCASE <b>ONLINE</b>
          </div>
          <div className="visual-label visual-label-bottom">
            CINEBOOK <i>•</i> CONNECTIFY <i>•</i> LINK-FORGE
          </div>
          <div className="visual-frame" />
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
      <div className="hero-index">
        <b>01</b>
        <span> / 05</span>
      </div>
    </section>
  );
}
function TechMarquee() {
  const tech = [
    "JAVA",
    "SPRING BOOT",
    "HIBERNATE",
    "Spring MVC",
    "ORM",
    "SPRING SECURITY",
    "JWT",
    "REACT.JS",
    "POSTGRESQL",
    "REST API",
    "GIT",
    "MAVEN",
  ];
  return (
    <div className="marquee">
      <span className="marquee-label">TECH STACK //</span>
      <div className="marquee-window">
        <div className="marquee-track">
          {[...tech, ...tech].map((t, i) => (
            <span key={`${t}-${i}`}>
              <i>✳</i>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionTitle
        index="01"
        eyebrow="IDENTITY MODULE"
        title="BEYOND THE"
        accent=" CODE"
      />
      <div className="about-grid">
        <motion.div
          className="about-copy"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <p className="lead">
            I'm <span className="cyan-text">Karan Chauhan</span>, a Java Full
            Stack Developer focused on building reliable, maintainable
            applications.
          </p>
          <p>{profile.summary}</p>
          <div className="about-tags">
            <span>BACKEND ENGINEERING</span>
            <span>FULL STACK DEVELOPMENT</span>
            <span>REST API DESIGN</span>
          </div>
        </motion.div>
        <motion.div
          className="identity-card"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="card-corner tl" />
          <div className="card-corner br" />
          <div className="identity-top">
            <Cpu size={18} /> DEVELOPER_PROFILE.JSON <span>VERIFIED</span>
          </div>
          <div className="profile-photo-frame">
            <img
              src="/karan-profile.jpeg"
              alt="Karan Chauhan"
              className="profile-photo"
            />
            <span className="photo-corner photo-tl" />
            <span className="photo-corner photo-br" />
          </div>
          <h3>KARAN CHAUHAN</h3>
          <p>JAVA FULL STACK DEVELOPER</p>
          <div className="identity-divider" />
          <div className="identity-row">
            <span>SERVER</span>
            <b>MUMBAI,INDIA</b>
          </div>
          <div className="identity-row">
            <span>EDUCATION</span>
            <b>B.E. COMPUTER ENGINEERING</b>
          </div>
          <div className="identity-row">
            <span>UNIVERSITY</span>
            <b>MUMBAI UNIVERSITY</b>
          </div>
          <div className="identity-row">
            <span>CGPA</span>
            <b className="lime-text">7.66 / 10</b>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionTitle
        index="02"
        eyebrow="CAPABILITY MATRIX"
        title="MY TECH"
        accent=" ARSENAL"
      />
      <div className="skills-grid">
        {skills.map((group, i) => (
          <motion.article
            className="skill-panel"
            key={group.group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            transition={{ delay: i * 0.07 }}
          >
            <div className="skill-panel-head">
              <span>0{i + 1}</span>
              <h3>{group.group}</h3>
              <Code2 size={17} />
            </div>
            <div className="skill-chips">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <SectionTitle
        index="03"
        eyebrow="DEPLOYED CONCEPTS"
        title="TOP"
        accent=" PROJECTS"
      />
      <div className="projects-list">
        {projects.map((project, i) => (
          <motion.article
            className={`project-card accent-${project.accent}`}
            key={project.name}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
          >
            <div className="project-number">
              {project.number}
              <span> / 03</span>
            </div>
            <div className="project-main">
              <div className="project-category">{project.category}</div>
              <h3>
                {project.name}
                <span>_</span>
              </h3>
              <p className="project-description">{project.description}</p>
              <ul>
                {project.details.map((detail) => (
                  <li key={detail}>
                    <ChevronRight size={15} />
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="project-stack">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github size={15} /> SOURCE CODE <ExternalLink size={14} />
                </a>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    LIVE DEMO <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="link-placeholder">
                    
                  </span>
                )}
              </div>
            </div>
            <div className="project-visual">
              <div className="visual-orbit orbit-a" />
              <div className="visual-orbit orbit-b" />
              <div className="visual-core">
                {i === 0 ? "CB" : i === 1 ? "CN" : "LF"}
              </div>
              <div className="visual-cross cross-a">+</div>
              <div className="visual-cross cross-b">+</div>
              <span className="visual-code">
                0x{(i + 1).toString().padStart(2, "0")} // SYSTEM
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionTitle
        index="04"
        eyebrow="CAREER LOG"
        title="EXPERIENCE &"
        accent=" EDUCATION"
      />
      <div className="timeline">
        {experience.map((item, i) => (
          <motion.div
            className="timeline-item"
            key={item.company}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-node" />
            <div className="timeline-content">
              <span className="timeline-type">
                TRAINING / EXPERIENCE 0{i + 1}
              </span>
              <h3>{item.title}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="education-grid">
        {education.map((item, i) => (
          <motion.div
            className="education-card"
            key={item.period + item.degree}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="edu-period">{item.period}</span>
            <h3>{item.degree}</h3>
            <p>{item.subject}</p>
            <small>{item.institute}</small>
            <b>{item.result}</b>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <SectionTitle
        index="05"
        eyebrow="OPEN CHANNEL"
        title="LET'S BUILD"
        accent=" SOMETHING"
      />
      <div className="contact-panel">
        <div>
          <span className="contact-kicker">
            HAVE A ROLE OR PROJECT IN MIND?
          </span>
          <h3>
            INITIATE
            <br />
            <em>CONNECTION.</em>
          </h3>
          <p>
            I'm seeking an entry-level Java Developer opportunity where I can
            contribute to scalable applications and keep growing as an engineer.
          </p>
        </div>
        <div className="contact-methods">
          <a href={`mailto:${profile.email}`}>
            <Mail />
            <span>
              <small>EMAIL</small>
              {profile.email}
            </span>
            <ArrowUpRight />
          </a>
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            <Phone />
            <span>
              <small>PHONE</small>
              {profile.phone}
            </span>
            <ArrowUpRight />
          </a>
          <div className="contact-static">
            <MapPin />
            <span>
              <small>LOCATION</small>
              {profile.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#home">
        <span className="brand-mark">&lt;</span>KC
        <span className="brand-mark">/&gt;</span>
        <b>.</b>
      </a>
      <span>DESIGNED & ENGINEERED BY KARAN CHAUHAN</span>
      <span>© {new Date().getFullYear()} · ALL SYSTEMS NOMINAL</span>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="noise" />
      <Header />
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
