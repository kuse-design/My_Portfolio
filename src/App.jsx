import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["about", "experience", "projects", "skills", "contact"];

const SKILLS = [
  { cat: "Frontend", items: ["JavaScript", "React", "HTML5", "CSS3"] },
  { cat: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Apache Maven", "Python", "Django", "FastAPI", "Flask", "Go", "Gin"] },
  { cat: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { cat: "Tools", items: ["Linux", "Postman", "Git", "GitHub", "Docker"] },
];

const PROJECTS = [
  {
    name: "JERRY_PAY",
    desc: "Spring Boot-based Bank Management System with layered architecture, RESTful APIs, and Maven. Simulates core banking operations: account creation, deposits, withdrawals, transfers.",
    tech: ["Java", "Spring Boot", "Maven"],
    github: "https://github.com/kuse-design/JERRY_PAY",
    featured: true,
  },
  {
    name: "GatePass",
    desc: "Gate Pass Management System built with Spring Boot. Streamlines visitor access control, gate pass generation, and security verification through scalable RESTful APIs.",
    tech: ["Java", "Spring Boot"],
    github: "https://github.com/kuse-design/GatePass-push",
    featured: false,
  },
  {
    name: "HotelApp",
    desc: "Hotel Management Application handling room booking, customer management, reservations, and check-in/check-out. Built with clean layered architecture and RESTful APIs.",
    tech: ["Java", "Spring Boot"],
    github: "https://github.com/kuse-design/HotelApp",
    featured: true,
  },
  {
    name: "Expense_Tracker",
    desc: "Flask REST API for daily expense management. Features JWT auth, SQLAlchemy ORM, MySQL storage, category filtering, date filtering, and monthly spending summaries.",
    tech: ["Python", "Flask", "MySQL", "JWT"],
    github: "https://github.com/kuse-design/Expense_Tracker",
    featured: false,
  },
  {
    name: "student_course",
    desc: "RESTful API for managing student courses, enrollments, and grades. Built with FastAPI, MongoDB, and Pydantic for high-performance async data handling.",
    tech: ["Python", "FastAPI", "MongoDB"],
    github: "https://github.com/kuse-design/studentCourse",
    featured: false,
  },
  {
    name: "BankManager",
    desc: "Bank Management System using OOP principles — encapsulation, inheritance, polymorphism, and abstraction — to simulate core banking operations in a modular design.",
    tech: ["Java", "OOP"],
    github: "https://github.com/kuse-design/BankManager",
    featured: false,
  },
];

function useTypingEffect(text, speed = 60, delay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let timeout;
    let i = 0;
    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(interval); setDone(true); }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);
  return { displayed, done };
}

function GlitchText({ text, className }) {
  return (
    <span className={`glitch ${className || ""}`} data-text={text}>
      {text}
    </span>
  );
}

function ScanLine() {
  return <div className="scanline" aria-hidden="true" />;
}

function GridBg() {
  return <div className="grid-bg" aria-hidden="true" />;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalLines, setTerminalLines] = useState([]);
  const terminalRef = useRef(null);

  const { displayed: subtitle, done: subtitleDone } = useTypingEffect(
    "Software Engineer & Full Stack Developer",
    40,
    800
  );

  useEffect(() => {
    const lines = [
      { text: "$ whoami", delay: 200 },
      { text: "> oluwakuse-jeremiah", delay: 700 },
      { text: "$ location", delay: 1200 },
      { text: "> Lagos, Nigeria 🇳🇬", delay: 1700 },
      { text: "$ status", delay: 2200 },
      { text: "> available for opportunities", delay: 2700 },
      { text: "$ stack --list", delay: 3200 },
      { text: "> Java · Spring Boot · Python · React · Go", delay: 3700 },
      { text: "$ _", delay: 4200, cursor: true },
    ];
    lines.forEach(({ text, delay, cursor }) => {
      setTimeout(() => {
        setTerminalLines((prev) => [...prev, { text, cursor }]);
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
      }, delay);
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((id) => document.getElementById(id));
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollY) {
          setActiveSection(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@300;400;500;600;700&family=Orbitron:wght@400;500;700;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #030a06;
          --bg2: #050f08;
          --bg3: #071410;
          --green: #00ff88;
          --green2: #00cc6a;
          --green3: #00ff4440;
          --dim: #0a2a18;
          --text: #c8ffd4;
          --muted: #4a7a5a;
          --border: #0d2a1a;
          --mono: 'Share Tech Mono', monospace;
          --display: 'Orbitron', monospace;
          --body: 'Rajdhani', sans-serif;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--body);
          font-size: 16px;
          line-height: 1.6;
          overflow-x: hidden;
        }

        ::selection { background: var(--green); color: #000; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--green2); border-radius: 2px; }

        .grid-bg {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .scanline {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1; pointer-events: none;
          background: linear-gradient(transparent 50%, rgba(0,255,136,0.015) 50%);
          background-size: 100% 4px;
          animation: scanline 8s linear infinite;
          opacity: 0.4;
        }

        @keyframes scanline {
          0% { background-position: 0 0; }
          100% { background-position: 0 100vh; }
        }

        .glitch {
          position: relative;
          display: inline-block;
        }
        .glitch::before, .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
        }
        .glitch::before {
          animation: glitch1 4s infinite;
          color: #00ffff;
          clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
          opacity: 0.7;
        }
        .glitch::after {
          animation: glitch2 4s infinite;
          color: #ff0066;
          clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
          opacity: 0.7;
        }
        @keyframes glitch1 {
          0%, 90%, 100% { transform: none; opacity: 0; }
          91% { transform: translate(-2px, -1px); opacity: 0.7; }
          93% { transform: translate(2px, 1px); opacity: 0; }
          95% { transform: translate(-1px, 2px); opacity: 0.7; }
          97% { transform: none; opacity: 0; }
        }
        @keyframes glitch2 {
          0%, 88%, 100% { transform: none; opacity: 0; }
          89% { transform: translate(2px, 1px); opacity: 0.7; }
          91% { transform: translate(-2px, -1px); opacity: 0; }
          93% { transform: translate(1px, -2px); opacity: 0.7; }
          95% { transform: none; opacity: 0; }
        }

        /* NAV */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: rgba(3, 10, 6, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 0 clamp(20px, 5vw, 60px);
          height: 64px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo {
          font-family: var(--display);
          font-size: 14px;
          color: var(--green);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .nav-logo span { color: var(--muted); }
        .nav-links { display: flex; gap: 32px; list-style: none; }
        .nav-links a {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--muted);
          text-decoration: none;
          letter-spacing: 0.08em;
          transition: color 0.2s;
          cursor: pointer;
        }
        .nav-links a.active, .nav-links a:hover { color: var(--green); }
        .nav-links a.active::before { content: '> '; }
        .menu-btn {
          display: none;
          background: none; border: 1px solid var(--border);
          color: var(--green); font-family: var(--mono); font-size: 12px;
          padding: 6px 12px; cursor: pointer; border-radius: 2px;
        }
        .mobile-menu {
          display: none; position: fixed; top: 64px; left: 0; right: 0; z-index: 99;
          background: rgba(3,10,6,0.98);
          border-bottom: 1px solid var(--border);
          padding: 24px 32px;
          flex-direction: column; gap: 20px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          font-family: var(--mono); font-size: 14px;
          color: var(--muted); text-decoration: none; cursor: pointer;
        }
        .mobile-menu a:hover { color: var(--green); }

        /* LAYOUT */
        main { position: relative; z-index: 2; }
        section { padding: clamp(60px,10vh,100px) clamp(20px,5vw,80px); max-width: 1100px; margin: 0 auto; }
        .section-label {
          font-family: var(--mono); font-size: 12px;
          color: var(--green2); letter-spacing: 0.12em;
          margin-bottom: 16px;
        }
        .section-title {
          font-family: var(--display); font-size: clamp(24px, 4vw, 36px);
          font-weight: 700; color: var(--text);
          margin-bottom: 48px;
          text-transform: uppercase; letter-spacing: 0.05em;
        }
        .section-title::after {
          content: '';
          display: block;
          width: 60px; height: 2px;
          background: var(--green);
          margin-top: 12px;
        }

        /* HERO */
        #hero-section {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
          padding-top: 100px;
          max-width: 1100px;
          margin: 0 auto;
          padding-left: clamp(20px,5vw,80px);
          padding-right: clamp(20px,5vw,80px);
        }
        .hero-left {}
        .hero-status {
          display: inline-flex; align-items: center; gap: 8px;
          font-family: var(--mono); font-size: 11px; color: var(--green2);
          border: 1px solid var(--dim); border-radius: 2px;
          padding: 6px 14px; margin-bottom: 28px;
          background: var(--green3);
        }
        .status-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--green);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .hero-name {
          font-family: var(--display);
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 900;
          line-height: 1.05;
          color: #fff;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .hero-name .accent { color: var(--green); }
        .hero-role {
          font-family: var(--mono); font-size: clamp(12px, 2vw, 15px);
          color: var(--green2); margin-bottom: 24px;
          min-height: 24px;
        }
        .cursor { display: inline-block; width: 2px; height: 1em; background: var(--green); margin-left: 2px; animation: blink 1s infinite; vertical-align: text-bottom; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .hero-tagline {
          font-size: 15px; color: var(--muted); line-height: 1.7;
          max-width: 460px; margin-bottom: 36px;
          font-family: var(--body);
        }
        .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
        .btn {
          font-family: var(--mono); font-size: 12px; letter-spacing: 0.08em;
          padding: 12px 24px; border-radius: 2px; cursor: pointer;
          text-decoration: none; display: inline-block;
          transition: all 0.2s;
          text-transform: uppercase;
        }
        .btn-green {
          background: var(--green); color: #000;
          border: 1px solid var(--green); font-weight: 700;
        }
        .btn-green:hover { background: transparent; color: var(--green); }
        .btn-outline {
          background: transparent; color: var(--green);
          border: 1px solid var(--border);
        }
        .btn-outline:hover { border-color: var(--green); background: var(--green3); }

        /* TERMINAL */
        .terminal {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 6px;
          overflow: hidden;
          font-family: var(--mono);
          font-size: 13px;
        }
        .terminal-header {
          background: var(--dim);
          padding: 10px 16px;
          display: flex; align-items: center; gap: 8px;
          border-bottom: 1px solid var(--border);
        }
        .t-dot { width: 10px; height: 10px; border-radius: 50%; }
        .t-red { background: #ff5f57; }
        .t-yellow { background: #febc2e; }
        .t-green { background: #28c840; }
        .t-title { margin-left: 8px; color: var(--muted); font-size: 11px; }
        .terminal-body { padding: 20px; min-height: 220px; max-height: 300px; overflow-y: auto; }
        .t-line { color: var(--text); line-height: 2; }
        .t-line.cmd { color: var(--green2); }
        .t-line .t-cursor { display: inline-block; width: 8px; height: 14px; background: var(--green); vertical-align: middle; animation: blink 1s infinite; }

        /* ABOUT */
        .about-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 60px; align-items: start; }
        .about-text { font-size: 16px; color: #8aaa96; line-height: 1.9; }
        .about-text p { margin-bottom: 16px; }
        .about-stats { display: flex; flex-direction: column; gap: 24px; }
        .stat-box {
          border: 1px solid var(--border);
          border-left: 3px solid var(--green);
          padding: 20px 24px;
          background: var(--bg2);
        }
        .stat-num { font-family: var(--display); font-size: 36px; color: var(--green); font-weight: 700; }
        .stat-label { font-family: var(--mono); font-size: 11px; color: var(--muted); letter-spacing: 0.08em; margin-top: 4px; }

        /* EXPERIENCE */
        .exp-item {
          border: 1px solid var(--border);
          border-left: 3px solid var(--green);
          padding: 28px 32px;
          background: var(--bg2);
          margin-bottom: 20px;
          position: relative;
        }
        .exp-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
        .exp-role { font-family: var(--display); font-size: 16px; color: var(--text); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
        .exp-company { font-family: var(--mono); font-size: 13px; color: var(--green2); margin-top: 4px; }
        .exp-meta { font-family: var(--mono); font-size: 11px; color: var(--muted); text-align: right; }
        .exp-desc { font-size: 14px; color: #7a9a86; line-height: 1.8; }

        /* EDUCATION */
        .edu-box {
          border: 1px solid var(--border);
          border-left: 3px solid var(--green2);
          padding: 28px 32px;
          background: var(--bg2);
        }
        .edu-degree { font-family: var(--display); font-size: 15px; color: var(--text); font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
        .edu-school { font-family: var(--mono); font-size: 13px; color: var(--green2); margin-top: 6px; }
        .edu-year { font-family: var(--mono); font-size: 11px; color: var(--muted); margin-top: 4px; }

        /* PROJECTS */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
        .proj-card {
          border: 1px solid var(--border);
          background: var(--bg2);
          padding: 28px;
          position: relative;
          transition: border-color 0.2s, transform 0.2s;
          display: flex; flex-direction: column;
        }
        .proj-card:hover { border-color: var(--green); transform: translateY(-4px); }
        .proj-card.featured { border-color: var(--dim); }
        .proj-card.featured::before {
          content: 'FEATURED';
          position: absolute; top: -1px; right: 20px;
          background: var(--green); color: #000;
          font-family: var(--mono); font-size: 9px; font-weight: 700;
          padding: 3px 8px; letter-spacing: 0.1em;
        }
        .proj-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
        .proj-name { font-family: var(--display); font-size: 15px; color: var(--text); font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; }
        .proj-links { display: flex; gap: 12px; }
        .proj-link {
          font-family: var(--mono); font-size: 11px; color: var(--muted);
          text-decoration: none; letter-spacing: 0.06em;
          transition: color 0.2s;
        }
        .proj-link:hover { color: var(--green); }
        .proj-desc { font-size: 13px; color: #6a8a76; line-height: 1.7; flex: 1; margin-bottom: 20px; }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
        .proj-tag {
          font-family: var(--mono); font-size: 10px;
          color: var(--green2); background: var(--green3);
          border: 1px solid var(--dim);
          padding: 3px 10px; border-radius: 2px; letter-spacing: 0.06em;
        }

        /* SKILLS */
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
        .skill-group {
          border: 1px solid var(--border);
          background: var(--bg2);
          padding: 24px;
        }
        .skill-group-name {
          font-family: var(--mono); font-size: 11px;
          color: var(--green); letter-spacing: 0.1em;
          margin-bottom: 16px; text-transform: uppercase;
        }
        .skill-group-name::before { content: '// '; }
        .skill-items { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-item {
          font-family: var(--mono); font-size: 12px;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 4px 12px; border-radius: 2px;
          transition: all 0.2s; cursor: default;
          letter-spacing: 0.04em;
        }
        .skill-item:hover { color: var(--green); border-color: var(--green); background: var(--green3); }

        /* CONTACT */
        .contact-inner {
          display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start;
        }
        .contact-text { font-size: 15px; color: #7a9a86; line-height: 1.8; margin-bottom: 32px; }
        .contact-links { display: flex; flex-direction: column; gap: 16px; }
        .contact-link {
          display: flex; align-items: center; gap: 16px;
          font-family: var(--mono); font-size: 13px;
          color: var(--muted); text-decoration: none;
          border: 1px solid var(--border); padding: 14px 20px;
          background: var(--bg2); transition: all 0.2s;
        }
        .contact-link:hover { border-color: var(--green); color: var(--green); background: var(--green3); }
        .contact-link-icon { color: var(--green2); font-size: 16px; }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .form-field { display: flex; flex-direction: column; gap: 6px; }
        .form-label { font-family: var(--mono); font-size: 11px; color: var(--muted); letter-spacing: 0.08em; }
        .form-input, .form-textarea {
          background: var(--bg2); border: 1px solid var(--border);
          color: var(--text); font-family: var(--mono); font-size: 13px;
          padding: 12px 16px; border-radius: 2px; outline: none;
          transition: border-color 0.2s;
        }
        .form-input:focus, .form-textarea:focus { border-color: var(--green); }
        .form-textarea { resize: vertical; min-height: 120px; }

        /* FOOTER */
        footer {
          border-top: 1px solid var(--border);
          padding: 32px clamp(20px,5vw,80px);
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 16px;
          position: relative; z-index: 2;
        }
        .footer-left { font-family: var(--mono); font-size: 12px; color: var(--muted); }
        .footer-left span { color: var(--green2); }
        .footer-right { display: flex; gap: 24px; }
        .footer-right a { font-family: var(--mono); font-size: 11px; color: var(--muted); text-decoration: none; letter-spacing: 0.06em; transition: color 0.2s; }
        .footer-right a:hover { color: var(--green); }

        /* DIVIDER */
        .divider { border: none; border-top: 1px solid var(--border); margin: 0 clamp(20px,5vw,80px); position: relative; z-index: 2; }

        @media (max-width: 768px) {
          #hero-section { grid-template-columns: 1fr; }
          .terminal { display: none; }
          .about-grid { grid-template-columns: 1fr; gap: 32px; }
          .contact-inner { grid-template-columns: 1fr; gap: 32px; }
          .nav-links { display: none; }
          .menu-btn { display: block; }
        }
      `}</style>

      <GridBg />
      <ScanLine />

      <nav>
        <div className="nav-logo">OJ<span>.dev</span></div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                className={activeSection === l ? "active" : ""}
                onClick={() => scrollTo(l)}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button className="menu-btn" onClick={() => setMenuOpen((o) => !o)}>
          {menuOpen ? "[ close ]" : "[ menu ]"}
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l} onClick={() => scrollTo(l)}>$ {l}</a>
        ))}
      </div>

      <main>
        {/* HERO */}
        <div id="hero-section">
          <div className="hero-left">
            <div className="hero-status">
              <span className="status-dot" />
              available for opportunities
            </div>
            <h1 className="hero-name">
              <GlitchText text="OLUWAKUSE" />{" "}
              <span className="accent">JEREMIAH</span>
            </h1>
            <div className="hero-role">
              {subtitle}
              {!subtitleDone && <span className="cursor" />}
            </div>
            <p className="hero-tagline">
              Focused on building scalable applications, clean architecture, and modern digital solutions. Passionate about leveraging technology to create efficient, user-centered, and impactful software experiences.
            </p>
            <div className="hero-btns">
              <a className="btn btn-green" onClick={() => scrollTo("projects")}>
                View Projects
              </a>
              <a className="btn btn-outline" onClick={() => scrollTo("contact")}>
                Get in Touch
              </a>
              <a className="btn btn-outline" href="https://github.com/kuse-design" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="terminal">
            <div className="terminal-header">
              <span className="t-dot t-red" />
              <span className="t-dot t-yellow" />
              <span className="t-dot t-green" />
              <span className="t-title">bash — oluwakuse@dev</span>
            </div>
            <div className="terminal-body" ref={terminalRef}>
              {terminalLines.map((line, i) => (
                <div key={i} className={`t-line ${line.text.startsWith("$") ? "cmd" : ""}`}>
                  {line.text}
                  {line.cursor && <span className="t-cursor" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="divider" />

        {/* ABOUT */}
        <section id="about">
          <div className="section-label">// 01 — about.me</div>
          <div className="section-title">Who I Am</div>
          <div className="about-grid">
            <div>
              <div className="about-text">
                <p>
                  I am a Software Engineer passionate about building scalable applications and modern digital solutions. I enjoy writing clean, maintainable code and creating user-focused experiences that solve real-world problems.
                </p>
                <p>
                  My interests span backend development, web technologies, and software architecture, with a strong focus on continuous learning and innovation. I am driven by the opportunity to use technology to create efficient, impactful, and meaningful solutions.
                </p>
                <p>
                  Currently based in Lagos, Nigeria, I trained at Semicolon Africa where I built a strong foundation in software engineering through intensive hands-on learning and real-world project development.
                </p>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-box">
                <div className="stat-num">6+</div>
                <div className="stat-label">projects built</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">10+</div>
                <div className="stat-label">technologies</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">1yr+</div>
                <div className="stat-label">of engineering</div>
              </div>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="section-label">// 02 — experience</div>
          <div className="section-title">Work & Training</div>

          <div className="exp-item">
            <div className="exp-header">
              <div>
                <div className="exp-role">Software Engineering Trainee</div>
                <div className="exp-company">@ Semicolon Africa</div>
              </div>
              <div className="exp-meta">
                <div>Sep 2025 – 2026</div>
                <div>Lagos, Nigeria</div>
              </div>
            </div>
            <div className="exp-desc">
              Began my journey into software engineering at Semicolon Africa, gaining hands-on experience in software development, problem-solving, and collaborative project building. The program strengthened my ability to think critically, write clean and maintainable code, and develop real-world applications. Through intensive learning and practical projects, I built a strong foundation in backend and web development. My experience there shaped both my technical skills and my growth mindset as a Software Engineer.
            </div>
          </div>

          <div style={{ marginTop: 40 }}>
            <div className="section-label" style={{ marginBottom: 16 }}>// education</div>
            <div className="edu-box">
              <div className="edu-degree">B.Sc Plant Science and Biotechnology</div>
              <div className="edu-school">Adekunle Ajasin University</div>
              <div className="edu-year">2022</div>
            </div>
          </div>
        </section>

        <hr className="divider" />

        {/* PROJECTS */}
        <section id="projects">
          <div className="section-label">// 03 — projects</div>
          <div className="section-title">What I've Built</div>
          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <div key={p.name} className={`proj-card ${p.featured ? "featured" : ""}`}>
                <div className="proj-top">
                  <div className="proj-name">{p.name}</div>
                  <div className="proj-links">
                    {p.github && (
                      <a className="proj-link" href={p.github} target="_blank" rel="noreferrer">
                        [github]
                      </a>
                    )}
                    {p.demo && (
                      <a className="proj-link" href={p.demo} target="_blank" rel="noreferrer">
                        [demo]
                      </a>
                    )}
                  </div>
                </div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tags">
                  {p.tech.map((t) => (
                    <span key={t} className="proj-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* SKILLS */}
        <section id="skills">
          <div className="section-label">// 04 — skills</div>
          <div className="section-title">Tech Stack</div>
          <div className="skills-grid">
            {SKILLS.map((g) => (
              <div key={g.cat} className="skill-group">
                <div className="skill-group-name">{g.cat}</div>
                <div className="skill-items">
                  {g.items.map((s) => (
                    <span key={s} className="skill-item">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* CONTACT */}
        <section id="contact">
          <div className="section-label">// 05 — contact</div>
          <div className="section-title">Get In Touch</div>
          <div className="contact-inner">
            <div>
              <p className="contact-text">
                I'm currently open to new opportunities, collaborations, and interesting projects. Whether you have a question, a project idea, or just want to say hi — my inbox is always open.
              </p>
              <div className="contact-links">
                <a className="contact-link" href="mailto:oluwakusejerry1@gmail.com">
                  <span className="contact-link-icon">✉</span>
                  oluwakusejerry1@gmail.com
                </a>
                <a className="contact-link" href="https://github.com/kuse-design" target="_blank" rel="noreferrer">
                  <span className="contact-link-icon">⌥</span>
                  github.com/kuse-design
                </a>
                <a className="contact-link" href="https://www.linkedin.com/in/oluwakuse-jeremiah-b687092bb/" target="_blank" rel="noreferrer">
                  <span className="contact-link-icon">◈</span>
                  LinkedIn Profile
                </a>
                <a className="contact-link" href="https://wa.me/2348130659220" target="_blank" rel="noreferrer">
                  <span className="contact-link-icon">✆</span>
                  WhatsApp: +234 813 065 9220
                </a>
              </div>
            </div>
            <div className="contact-form">
              <div className="form-field">
                <label className="form-label">// name</label>
                <input className="form-input" type="text" placeholder="Your name" />
              </div>
              <div className="form-field">
                <label className="form-label">// email</label>
                <input className="form-input" type="email" placeholder="your@email.com" />
              </div>
              <div className="form-field">
                <label className="form-label">// message</label>
                <textarea className="form-textarea" placeholder="What's on your mind?" />
              </div>
              <button className="btn btn-green" style={{ alignSelf: "flex-start" }}>
                Send Message
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-left">
          © 2026 <span>Oluwakuse Jeremiah</span> — Built with React
        </div>
        <div className="footer-right">
          <a href="https://github.com/kuse-design" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/oluwakuse-jeremiah-b687092bb/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:oluwakusejerry1@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}
