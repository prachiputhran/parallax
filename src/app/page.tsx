"use client";

import { useEffect, useState } from "react";

const nav = [
  ["01", "About", "#about"],
  ["02", "Work", "#work"],
  ["03", "Research", "#research"],
  ["04", "Toolkit", "#toolkit"],
  ["05", "Journey", "#journey"],
  ["06", "Achievements", "#achievements"],
  ["07", "Connect", "#connect"],
];

const projects = [
  {
    number: "01",
    type: "MULTI-AGENT REASONING",
    title: "ArgueBot",
    description:
      "An argument-analysis system exploring structured debate, evidence evaluation and multi-agent reasoning. Built around LangGraph and a dynamic debate orchestration approach.",
    stack: ["LangGraph", "Python", "LLM workflows", "Evaluation"],
    href: "https://github.com/prachiputhran/arguebot",
    link: "Explore repository",
    visual: "argue",
  },
  {
    number: "02",
    type: "ROBOTICS · AUTONOMOUS SYSTEMS",
    title: "Autonomous Medicine Delivery Robot",
    description:
      "A robotics simulation exploring autonomous navigation and medicine delivery workflows using ROS 2, Gazebo, SLAM, Nav2, QR-based room identification and YOLOv8.",
    stack: ["ROS 2", "Gazebo", "SLAM", "Nav2", "YOLOv8"],
    href: "https://github.com/prachiputhran/autonomous-medicine-delivery-robot",
    link: "Explore repository",
    visual: "robot",
  },
  {
    number: "03",
    type: "COMPUTER VISION · HEALTHCARE AI",
    title: "Retinal Disease Classification",
    description:
      "Deep-learning work on retinal image classification and explainability, including diabetic-retinopathy grading and diabetic-macular-edema risk assessment. Explore both repository implementations.",
    stack: ["PyTorch", "ResNet", "ViT", "Grad-CAM", "OpenCV"],
    href: "https://github.com/prachiputhran/retinal_p1",
    secondaryHref: "https://github.com/prachiputhran/vit-retinal-classification",
    link: "ResNet implementation",
    secondaryLink: "ViT / research repository",
    visual: "retina",
  },
  {
    number: "04",
    type: "PORTFOLIO · CREATIVE ENGINEERING",
    title: "PARALLAX",
    description:
      "This portfolio: an evolving digital space for applied AI, research and engineering. Designed around multiple perspectives, depth and interaction.",
    stack: ["Next.js", "TypeScript", "React", "CSS motion"],
    href: "https://github.com/prachiputhran/parallax",
    link: "PARALLAX repository",
    visual: "parallax",
    status: "IN DEVELOPMENT",
  },
];

const skills = [
  ["AI & MACHINE LEARNING", "PyTorch", "Scikit-learn", "TensorFlow", "Model evaluation"],
  ["COMPUTER VISION", "OpenCV", "Albumentations", "ViT", "ResNet", "Grad-CAM"],
  ["LLM & REASONING", "LangGraph", "Agent workflows", "Prompt design", "Explainability"],
  ["DATA & ENGINEERING", "Python", "SQL", "Pandas", "NumPy", "Power BI"],
  ["ROBOTICS", "ROS 2", "Gazebo", "SLAM", "Nav2", "YOLOv8"],
  ["DEVELOPMENT", "Git", "GitHub", "FastAPI", "Streamlit", "TypeScript"],
];

function Mark({ kind }: { kind: string }) {
  if (kind === "github") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" fill="currentColor"/></svg>;
  if (kind === "globe") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M2.9 12h18.2M12 2.8c2.4 2.5 3.5 5.6 3.5 9.2s-1.1 6.7-3.5 9.2c-2.4-2.5-3.5-5.6-3.5-9.2S9.6 5.3 12 2.8Z"/></svg>;
  if (kind === "mail") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.8" y="4.5" width="18.4" height="15" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7M21 3 11 13"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>;
}

export default function Home() {
  const [active, setActive] = useState("#top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null);

  useEffect(() => {
    const sections = ["top", "about", "work", "research", "toolkit", "journey", "achievements", "connect"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top">
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="PARALLAX home"><span className="brand-mark">P<span>.</span></span><span className="brand-name">PARALLAX</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><span/><span/></button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          {nav.map(([n, label, href]) => <a key={href} className={active === href ? "nav-link active" : "nav-link"} href={href} onClick={() => setMenuOpen(false)}><small>{n}</small>{label}</a>)}
        </nav>
        <a className="top-cta" href="#connect">LET&apos;S TALK <span>↗</span></a>
      </header>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot"/> APPLIED AI ENGINEER <span className="eyebrow-line"/></div>
          <p className="hero-kicker">INTELLIGENCE IS NEVER ONE-DIMENSIONAL.</p>
          <h1 id="hero-title">A different<br/><em>perspective.</em></h1>
          <p className="hero-description">I build and explore intelligent systems — how they see, reason, collaborate and make decisions.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">EXPLORE THE WORK <span>↗</span></a><a className="text-link" href="#about">GET TO KNOW ME <span>↓</span></a></div>
          <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
        </div>
        <div className="orb-stage" aria-label="Abstract luminous three-dimensional orb">
          <div className="orb-halo halo-one"/><div className="orb-halo halo-two"/>
          <div className="orb-orbit orbit-a"/><div className="orb-orbit orbit-b"/><div className="orb-orbit orbit-c"/>
          <div className="orb-core"><div className="orb-shine"/><div className="orb-contour"/></div>
          <div className="orb-cross cross-one"/><div className="orb-cross cross-two"/>
          <div className="orb-caption"><span>FIG. 01</span><span>PERCEPTION / POSSIBILITY</span></div>
        </div>
        <div className="hero-index">01 <span>/</span> 07</div>
      </section>

      <section id="about" className="section section-about">
        <div className="section-head"><span className="section-number">01 — THE MIND</span><span className="section-tag">BEHIND THE SYSTEMS</span></div>
        <div className="about-layout">
          <h2>Curiosity is my<br/><em>operating system.</em></h2>
          <div className="about-text"><p className="lead">I&apos;m Prachi Puthran, an AI &amp; Data Science engineering student interested in building applied AI that is useful, understandable and thoughtfully engineered.</p><p>My work moves across computer vision, explainable AI, agentic workflows and autonomous systems. I&apos;m drawn to the questions behind the technology: what does a model perceive, why does it decide, and how can we make that decision more trustworthy?</p><div className="principles"><span>01 / SEE</span><span>02 / EXPLAIN</span><span>03 / REASON</span><span>04 / BUILD</span></div><p className="currently-exploring"><span>NOW EXPLORING</span> Adaptive AI systems, multi-agent collaboration and trustworthy decision-making.</p></div>
        </div>
      </section>

      <section id="work" className="section section-work">
        <div className="section-head"><span className="section-number">02 — SELECTED WORK</span><span className="section-tag">THOUGHT MADE TANGIBLE</span></div>
        <div className="work-intro"><h2>Built to explore.<br/><em>Made to matter.</em></h2><p>A selection of engineering experiments and projects at the intersection of intelligence, interaction and impact.</p></div>
        <div className="project-list">
          {projects.map((project) => <article className="project-card" key={project.number}>
            <div className={`project-art ${project.visual}`} aria-hidden="true"><div className="art-grid"/><div className="art-shape"/><span className="art-index">{project.number}</span><span className="art-crosshair">+</span></div>
            <div className="project-content"><div className="project-meta"><span>{project.type}</span>{project.status && <span className="status">{project.status}</span>}</div><h3>{project.title}</h3><p>{project.description}</p><div className="stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">{project.link} <span>↗</span></a>{project.secondaryHref && <a href={project.secondaryHref} target="_blank" rel="noreferrer">{project.secondaryLink} <span>↗</span></a>}</div></div>
          </article>)}
        </div>
        <div className="experience-block">
          <div className="experience-heading">
            <div><p className="micro-label">BEYOND THE PROJECTS</p><h3>Experience, <em>in practice.</em></h3></div>
            <span className="experience-count">02 ROLES · 2026</span>
          </div>
          <div className="experience-list">
            <article className={expandedExperience === "squirrel" ? "experience-item expanded" : "experience-item"}>
              <button className="experience-trigger" onClick={() => setExpandedExperience(expandedExperience === "squirrel" ? null : "squirrel")} aria-expanded={expandedExperience === "squirrel"}>
                <span className="experience-index">01</span><span className="experience-main"><strong>Squirrel Compliancy Solutions</strong><small>Software Engineer Intern · Backend &amp; Engineering Analytics</small></span><span className="experience-period">JUN — DEC 2026</span><span className="experience-toggle">{expandedExperience === "squirrel" ? "−" : "+"}</span>
              </button>
              {expandedExperience === "squirrel" && <div className="experience-detail"><p>Contributed to backend-focused engineering workflows and release intelligence, translating project data into clearer operational visibility for engineering teams.</p><ul><li>Built Python-based processing and GitHub Projects API synchronisation workflows.</li><li>Worked on release dashboards and views for project managers, team leads and individual contributors.</li><li>Analysed release progress, overdue work, status distribution and delivery trends.</li></ul><div className="experience-tools"><span>PYTHON</span><span>GITHUB PROJECTS API</span><span>DATA ANALYSIS</span><span>DASHBOARDS</span></div><div className="document-slot"><span>OFFER LETTER</span><a className="experience-document-link" href="#">ADD OFFER LETTER LINK <span>↗</span></a></div></div>}
            </article>
            <article className={expandedExperience === "ndt" ? "experience-item expanded" : "experience-item"}>
              <button className="experience-trigger" onClick={() => setExpandedExperience(expandedExperience === "ndt" ? null : "ndt")} aria-expanded={expandedExperience === "ndt"}>
                <span className="experience-index">02</span><span className="experience-main"><strong>Innovative NDT</strong><small>Business Analyst Intern · Data &amp; Power BI</small></span><span className="experience-period">JAN — JUN 2026</span><span className="experience-toggle">{expandedExperience === "ndt" ? "−" : "+"}</span>
              </button>
              {expandedExperience === "ndt" && <div className="experience-detail"><p>Supported business reporting and operational visibility by translating business requirements into practical data dashboards.</p><ul><li>Designed and delivered 8+ Power BI KPI dashboards.</li><li>Organised operational metrics into clear, decision-supporting reports.</li><li>Helped streamline recurring reporting, saving approximately three hours per week.</li></ul><div className="experience-tools"><span>POWER BI</span><span>DATA ANALYSIS</span><span>KPIs</span><span>REPORTING</span></div><div className="document-slot"><span>OFFER LETTER</span><a className="experience-document-link" href="#">ADD OFFER LETTER LINK <span>↗</span></a></div></div>}
            </article>
          </div>
        </div>
        <div className="all-work"><span>MORE EXPERIMENTS &amp; CODE</span><a href="https://github.com/prachiputhran" target="_blank" rel="noreferrer">VIEW GITHUB PROFILE ↗</a></div>
      </section>

      <section id="research" className="section section-research">
        <div className="section-head"><span className="section-number">03 — RESEARCH</span><span className="section-tag">QUESTIONS BEFORE CONCLUSIONS</span></div>
        <div className="research-layout"><div><p className="micro-label">PUBLISHED RESEARCH · 2026</p><h2>Can we trust<br/><em>what AI explains?</em></h2></div><div className="research-copy"><h3>Evaluating Explainable AI Methods in High-Stakes Healthcare Machine Learning Systems</h3><p>An investigation of SHAP and LIME across healthcare prediction tasks, examining explanation behaviour and stability across machine-learning models.</p><div className="research-details"><span>FOCUS <b>Explainable AI · Trustworthy ML</b></span><span>METHODS <b>SHAP · LIME · Stability analysis</b></span><span>DOI <b>10.5281/zenodo.21442782</b></span></div><a className="outline-link" href="/research/explainable-ai-paper.pdf" target="_blank" rel="noreferrer">READ THE PAPER <span>↗</span></a></div></div>
        <div className="research-quote">“A useful explanation should do more than look convincing.<br/><em>It should earn our trust.</em>”</div>
      </section>

      <section id="toolkit" className="section section-toolkit">
        <div className="section-head"><span className="section-number">04 — THE TOOLKIT</span><span className="section-tag">TOOLS ARE A MEANS, NOT THE END</span></div>
        <div className="toolkit-intro"><h2>Fluent in the<br/><em>building blocks.</em></h2><p>Technologies and methods I&apos;ve worked with across projects, prototypes and research.</p></div>
        <div className="skill-grid">{skills.map(([category, ...items], i) => <div className="skill-cell" key={category}><span className="skill-no">0{i+1}</span><h3>{category}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section id="journey" className="section section-journey">
        <div className="section-head"><span className="section-number">05 — THE JOURNEY</span><span className="section-tag">ALWAYS IN PROGRESS</span></div>
        <h2>Learning by<br/><em>building things.</em></h2>
        <div className="timeline">
          <div className="timeline-item"><span className="timeline-date">2023 — 2027</span><div><h3>B.Tech · Artificial Intelligence &amp; Data Science</h3><p>Dr. D. Y. Patil's Ramrao Adik Institute of Technology</p></div><span className="timeline-type">EDUCATION</span></div>
          <div className="timeline-item"><span className="timeline-date">2026</span><div><h3>Software Engineering Intern</h3><p>Squirrel Compliancy Solutions · Backend development, engineering release dashboards and data analysis.</p></div><span className="timeline-type">EXPERIENCE</span></div>
          <div className="timeline-item"><span className="timeline-date">2026</span><div><h3>Business Analyst Intern</h3><p>Innovative NDT · Power BI KPI dashboards and operational reporting.</p></div><span className="timeline-type">EXPERIENCE</span></div>
          <div className="timeline-item"><span className="timeline-date">ONGOING</span><div><h3>Exploring applied AI</h3><p>Trustworthy AI, explainability, multi-agent reasoning and human-centred intelligent systems.</p></div><span className="timeline-type">INTERESTS</span></div>
        </div>
      </section>

      <section id="achievements" className="section section-achievements">
        <div className="section-head"><span className="section-number">06 — ACHIEVEMENTS</span><span className="section-tag">MILESTONES &amp; CREDENTIALS</span></div>
        <div className="achievements-intro"><div><p className="micro-label">A RECORD OF PROGRESS</p><h2>Proof of<br/><em>practice.</em></h2></div><p>A growing collection of certifications, credentials and milestones earned along the way.</p></div>
        <div className="certificate-grid">
          <article className="certificate-slot certificate-earned">
            <span className="certificate-number">01</span>
            <div><h3>SAP Certified — Back-End Developer, ABAP Cloud</h3><p>SAP · Issued 17 July 2026 · Valid through 18 July 2027</p></div>
            <a href="https://www.credly.com/badges/c71f9430-1fa3-4db0-9d33-fc067ead02a5" target="_blank" rel="noreferrer" className="certificate-link">VIEW VERIFIED CREDENTIAL <span>↗</span></a>
          </article>
          <article className="certificate-slot certificate-earned">
            <span className="certificate-number">02</span>
            <div><h3>Google Advanced Data Analytics Professional Certificate</h3><p>Google Career Certificates · Issued 30 December 2025</p></div>
            <a href="https://coursera.org/verify/professional-cert/UT3CNH9REJ05" target="_blank" rel="noreferrer" className="certificate-link">VIEW VERIFIED CERTIFICATE <span>↗</span></a>
          </article>
          <article className="certificate-slot certificate-earned">
            <span className="certificate-number">03</span>
            <div><h3>IBM Business Analyst Professional Certificate</h3><p>IBM · Issued 14 March 2026</p></div>
            <a href="https://coursera.org/verify/professional-cert/DJAAT401" target="_blank" rel="noreferrer" className="certificate-link">VIEW VERIFIED CERTIFICATE <span>↗</span></a>
          </article>
          <article className="certificate-slot certificate-open">
            <span className="certificate-number">04</span>
            <div><h3>Next milestone</h3><p>This space is reserved for a future certification.</p></div>
            <span className="certificate-coming">COMING SOON</span>
          </article>
        </div>
        <p className="achievement-note">SELECT A CREDENTIAL TO OPEN ITS OFFICIAL VERIFICATION PAGE.</p>
      </section>

      <footer id="connect" className="section section-connect">
        <div className="section-head"><span className="section-number">07 — CONNECTION</span><span className="section-tag">OPEN TO WHAT'S NEXT</span></div>
        <p className="micro-label">HAVE A QUESTION, IDEA OR COLLABORATION?</p><h2>Let&apos;s make<br/><em>something meaningful.</em></h2>
        <div className="connect-bottom"><div className="connect-actions"><a className="email-link" href="mailto:prachiputhran1007@gmail.com">prachiputhran1007@gmail.com <span>↗</span></a><div className="resume-slot"><span className="resume-label">RESUME / CV</span><a className="cv-link" href="#">ADD RESUME LINK <span>↗</span></a><small>Replace the # in the link with your resume URL when you upload it.</small></div></div><div className="social-links">
          <a href="https://github.com/prachiputhran" target="_blank" rel="noreferrer" aria-label="GitHub"><Mark kind="github"/></a>
          <a href="https://prachitv-asc22n8h.manus.space/#sitcom-credits" target="_blank" rel="noreferrer" aria-label="Personal website"><Mark kind="globe"/></a>
          <a href="mailto:prachiputhran1007@gmail.com" aria-label="Email"><Mark kind="mail"/></a>
        </div></div>
        <div className="footer-line"><a className="footer-brand" href="#top">PARALLAX<span>.</span></a><span>DESIGNED &amp; BUILT WITH CURIOSITY</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
