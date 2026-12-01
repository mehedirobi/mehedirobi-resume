
import React from "react";

// ---------- Profile Data ----------
const profile = {
  name: "Mehedi Hasan Robi",
  role: "Aspiring Software Engineer",
  phone: "+8801336458100",
  email: "mehedirobidev@gmail.com",
  location: "Dhaka, Bangladesh",
  links: [
    ["GitHub", "https://github.com/mehedirobi"],
    ["LinkedIn", "https://www.linkedin.com/in/mehedirobii/"],
    ["Portfolio", "https://mehedirobi-portfolio.netlify.app/"],
  ],
};

// ---------- Career Objective ----------
const objective =
  "Aspiring Software Engineer with hands-on experience in building responsive and full-stack web applications using modern JavaScript technologies. Skilled in frontend development, backend API integration, database management, authentication, and developing user-focused solutions. Passionate about problem-solving, writing clean and maintainable code, and continuously learning software engineering practices. Seeking an entry-level opportunity to contribute to real-world projects and grow within a collaborative engineering team.";

// ---------- Technical Skills ----------
const skills = [
  ["Programming Languages", "JavaScript (ES6+), HTML5, CSS3"],
  ["Frontend Development", "React.js, Next.js (Basics), Tailwind CSS, Responsive Web Design"],
  ["Backend Development", "Node.js, Express.js, RESTful APIs"],
  ["Database & Authentication", "MongoDB, Firebase Authentication"],
  ["Core Technical Skills", "CRUD Operations, API Integration, Authentication & Authorization, Role-Based Access Control, Full-Stack Development"],
  ["Tools & Platforms", "Git, GitHub, VS Code, Netlify, Vercel"],
];

// ---------- Project Technologies ----------
const TECH = "React.js, Node.js, Express.js, MongoDB, Firebase";

// ---------- Projects ----------
const projects = [
  {
    name: "GadgetGoods",
    live: "https://gadget-goods.netlify.app/",
    client: "https://github.com/mehedirobi/gadget-goods",
    tech: "React.js, Tailwind CSS, Firebase, JavaScript",
    points: [
      "Developed a responsive electronics e-commerce platform with product browsing, filtering, sorting, and detailed product pages.",
      "Implemented shopping cart, wishlist, promotional features, and Firebase Authentication with Google sign-in.",
    ],
  },
  {
    name: "Khelaro",
    live: "https://khelaro-project.netlify.app/",
    client: "https://github.com/mehedirobi/khelaro-client",
    server: "https://github.com/mehedirobi/khelaro-server",
    tech: TECH,
    points: [
      "Built a full-stack sports venue booking platform featuring turf discovery, date-based reservations, and time-slot management.",
      "Implemented role-based dashboards for customers and turf owners with RESTful API and MongoDB integration.",
    ],
  },
  {
    name: "UrbanFix",
    live: "https://urbanfix-project-01.netlify.app/",
    client: "https://github.com/mehedirobi/urban-fix",
    server: "https://github.com/mehedirobi/urban-fix-server",
    tech: TECH,
    points: [
      "Developed a civic issue reporting platform for citizens to submit, track, and manage infrastructure issues.",
      "Implemented Firebase Authentication, protected routes, and MongoDB-backed REST APIs for issue management.",
    ],
  },
];

// ---------- Education ----------
const education = {
  degree: "Diploma in Computer Science & Technology (CST)",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET), Dhaka, Bangladesh",
  date: "2026",
};

// ---------- Languages ----------
const languages = [
  ["Bengali", "Native"],
  ["English", "Intermediate"],
];

// ---------- Reusable Components ----------
const Section = ({ title, children }) => (
  <section className="resume-section">
    <h2 className="section-title">{title}</h2>
    {children}
  </section>
);

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="resume-link"
  >
    {children}
  </a>
);

const Divider = () => (
  <span className="resume-divider" aria-hidden="true">
    |
  </span>
);

const Project = ({ project }) => {
  const links = [
    ["Live Demo", project.live],
    ["Client GitHub", project.client],
    ...(project.server ? [["Server GitHub", project.server]] : []),
  ];

  return (
    <article className="project-item">
      <div className="project-heading">
        <h3 className="project-name">{project.name}</h3>

        <nav
          aria-label={`${project.name} project links`}
          className="project-links"
        >
          {links.map(([label, url], index) => (
            <React.Fragment key={label}>
              {index > 0 && <Divider />}
              <ExternalLink href={url}>{label}</ExternalLink>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <p className="project-tech">
        <strong>Technologies:</strong> {project.tech}
      </p>

      <ul className="bullet-list">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
};

// ---------- Main Resume Component ----------
const Resume = () => (
  <>
    <style>{`
      * {
        box-sizing: border-box;
      }

      @page {
        size: A4 portrait;
        margin: 10mm;
      }

      .resume-page {
        width: 100%;
        max-width: 210mm;
        min-height: 297mm;
        margin: 24px auto;
        padding: 10mm 13mm;
        background: #ffffff;
        color: #303846;
        font-family: Inter, "Segoe UI", Arial, sans-serif;
        font-size: 9.3pt;
        line-height: 1.38;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      /* Header */
      .resume-header {
        text-align: center;
        padding-bottom: 12px;
        border-bottom: 1.5px solid #25364a;
      }

      .resume-name {
        margin: 0;
        color: #172536;
        font-size: 26pt;
        font-weight: 800;
        letter-spacing: 0.25px;
        line-height: 1.15;
      }

      .resume-role {
        margin: 5px 0 9px;
        color: #344b63;
        font-size: 12pt;
        font-weight: 650;
        letter-spacing: 0.2px;
      }

      .resume-contact,
      .resume-profiles {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px 0;
        font-size: 8.8pt;
      }

      .resume-profiles {
        margin-top: 5px;
      }

      .resume-contact a {
        color: #303846;
        text-decoration: none;
      }

      /* Main Content */
      .resume-content {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 12px;
      }

      .resume-section {
        min-width: 0;
      }

      .section-title {
        margin: 0 0 7px;
        padding-bottom: 4px;
        border-bottom: 1px solid #9ba8b6;
        color: #172536;
        font-size: 10.5pt;
        font-weight: 750;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        break-after: avoid;
        page-break-after: avoid;
      }

      /* Career Objective */
      .objective-text {
        margin: 0;
        line-height: 1.55;
        text-align: justify;
      }

      /* Skills */
      .skill-row {
        margin: 0 0 4px;
        line-height: 1.42;
      }

      .skill-row strong {
        color: #172536;
        font-weight: 700;
      }

      /* Projects */
      .projects-list {
        display: flex;
        flex-direction: column;
        gap: 11px;
      }

      .project-item {
        break-inside: avoid;
        page-break-inside: avoid;
      }

      .project-heading {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }

      .project-name {
        margin: 0;
        color: #172536;
        font-size: 10.5pt;
        font-weight: 750;
      }

      .project-links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        flex-shrink: 0;
        white-space: nowrap;
        font-size: 8pt;
      }

      .project-tech {
        margin: 3px 0 4px;
        color: #566273;
        font-size: 8.6pt;
      }

      .project-tech strong {
        color: #34465a;
      }

      /* Bullets */
      .bullet-list {
        margin: 0;
        padding-left: 17px;
        list-style: disc;
      }

      .bullet-list li {
        margin-bottom: 3px;
        padding-left: 1px;
        line-height: 1.42;
      }

      .bullet-list li::marker {
        color: #25364a;
      }

      /* Links */
      .resume-link {
        color: #245b91;
        font-weight: 600;
        text-decoration: none;
      }

      .resume-link:hover {
        text-decoration: underline;
      }

      .resume-divider {
        margin: 0 7px;
        color: #a4acb6;
      }

      /* Education */
      .education-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 10px;
      }

      .education-degree {
        margin: 0;
        color: #172536;
        font-size: 10pt;
        font-weight: 700;
      }

      .education-date {
        flex-shrink: 0;
        color: #344b63;
        font-weight: 700;
      }

      .education-institution {
        margin: 3px 0 0;
        color: #566273;
        line-height: 1.45;
      }

      /* Languages */
      .language-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 28px;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .language-list li {
        margin: 0;
      }

      .language-list strong {
        color: #172536;
      }

      /* Tablet & Mobile */
      @media screen and (max-width: 600px) {
        .resume-page {
          width: 100%;
          min-height: auto;
          margin: 0;
          padding: 25px 18px;
        }

        .resume-name {
          font-size: 22pt;
        }

        .resume-role {
          font-size: 10pt;
          line-height: 1.4;
        }

        .resume-contact,
        .resume-profiles {
          font-size: 8.3pt;
        }

        .resume-content {
          gap: 14px;
        }

        .project-heading,
        .education-row {
          flex-direction: column;
          align-items: flex-start;
          gap: 5px;
        }

        .project-links {
          white-space: normal;
        }
      }

      /* PDF / Print */
      @media print {
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
        }

        .resume-page {
          width: 100%;
          max-width: none;
          min-height: 0;
          margin: 0;
          padding: 0;
          box-shadow: none;
        }

        .resume-section,
        .project-item {
          break-inside: avoid;
          page-break-inside: avoid;
        }

        a {
          text-decoration: none !important;
        }
      }
    `}</style>

    <main className="resume-page">
      <header className="resume-header">
        <h1 className="resume-name">{profile.name}</h1>
        <p className="resume-role">{profile.role}</p>

        <div className="resume-contact">
          <span>{profile.location}</span>
          <Divider />
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <Divider />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>

        <nav
          aria-label="Professional profiles"
          className="resume-profiles"
        >
          {profile.links.map(([label, url], index) => (
            <React.Fragment key={url}>
              {index > 0 && <Divider />}
              <ExternalLink href={url}>{label}</ExternalLink>
            </React.Fragment>
          ))}
        </nav>
      </header>

      <div className="resume-content">
        <Section title="Career Objective">
          <p className="objective-text">{objective}</p>
        </Section>

        <Section title="Skills">
          {skills.map(([category, items]) => (
            <p className="skill-row" key={category}>
              <strong>{category}:</strong> {items}
            </p>
          ))}
        </Section>

        <Section title="Projects">
          <div className="projects-list">
            {projects.map((project) => (
              <Project key={project.name} project={project} />
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="education-row">
            <h3 className="education-degree">
              {education.degree}
            </h3>
            <span className="education-date">
              {education.date}
            </span>
          </div>

          <p className="education-institution">
            {education.institution}
          </p>
        </Section>

        <Section title="Languages">
          <ul className="language-list">
            {languages.map(([language, level]) => (
              <li key={language}>
                <strong>{language}:</strong> {level}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  </>
);

export default Resume;
