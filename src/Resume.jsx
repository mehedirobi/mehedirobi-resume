import React from "react";

// ==========================================
// PROFILE DATA
// ==========================================

const profile = {
  name: "Mehedi Hasan Robi",
  role: "MERN Stack Developer | Aspiring Software Engineer",
  phone: "+8801336458100",
  email: "mehedirobidev@gmail.com",
  location: "Dhaka, Bangladesh",
  links: [
    ["GitHub", "https://github.com/mehedirobi"],
    ["LinkedIn", "https://www.linkedin.com/in/mehedirobii/"],
    ["Portfolio", "https://mehedirobi-portfolio.netlify.app/"],
  ],
};

// ==========================================
// CAREER OBJECTIVE
// ==========================================

const objective =
  "Aspiring Software Engineer and MERN Stack Developer with hands-on experience building responsive, full-stack web applications using JavaScript, React.js, Node.js, Express.js, and MongoDB. Skilled in REST API development, Firebase Authentication, role-based access control, and reusable UI components. Seeking an entry-level Software Engineer or MERN Stack Developer role to contribute to real-world projects and grow within a collaborative engineering team.";

// ==========================================
// SKILLS
// ==========================================

const skills = [
  ["Programming", "JavaScript (ES6+), HTML5, CSS3"],
  ["Frontend", "React.js, Tailwind CSS, Next.js (Basics), Responsive Design"],
  ["Backend", "Node.js, Express.js, RESTful APIs"],
  ["Database & Authentication", "MongoDB, Firebase Authentication"],
  [
    "Core Concepts",
    "CRUD Operations, API Integration, Authentication, Authorization, Role-Based Access Control",
  ],
  ["Tools & Platforms", "Git, GitHub, VS Code, Netlify, Vercel"],
];

// ==========================================
// PROJECT TECHNOLOGIES
// ==========================================

const TECH = "React.js, Node.js, Express.js, MongoDB, Firebase";

// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    name: "GadgetGoods",
    subtitle: "Electronics E-commerce Platform",
    live: "https://gadget-goods.netlify.app/",
    client: "https://github.com/mehedirobi/gadget-goods",
    tech: "React.js, JavaScript, Tailwind CSS, Firebase",
    points: [
      "Developed a responsive electronics storefront with product discovery, category filtering, sorting, and detailed product pages.",
      "Implemented a shopping cart, wishlist, and promotional features, with Firebase Authentication including Google sign-in.",
    ],
  },
  {
    name: "Khelaro",
    subtitle: "Turf Booking Platform",
    live: "https://khelaro-project.netlify.app/",
    client: "https://github.com/mehedirobi/khelaro-client",
    server: "https://github.com/mehedirobi/khelaro-server",
    tech: TECH,
    points: [
      "Built a full-stack sports venue booking platform with turf discovery, reservations, and time-slot management.",
      "Implemented customer and owner dashboards, role-based access control, REST APIs, and MongoDB integration.",
    ],
  },
  {
    name: "UrbanFix",
    subtitle: "Civic Issue Reporting Platform",
    live: "https://urbanfix-project-01.netlify.app/",
    client: "https://github.com/mehedirobi/urban-fix",
    server: "https://github.com/mehedirobi/urban-fix-server",
    tech: TECH,
    points: [
      "Built a civic platform that lets citizens report, track, and manage infrastructure-related issues.",
      "Integrated Firebase Authentication, protected routes, and MongoDB-backed REST APIs.",
    ],
  },
];

// ==========================================
// EDUCATION
// ==========================================

const education = {
  degree: "Diploma in Computer Science & Technology (CST)",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET), Dhaka, Bangladesh",
  date: "2027 (Expected)",
};

// ==========================================
// LANGUAGES
// ==========================================

const languages = [
  ["Bengali", "Native"],
  ["English", "Intermediate"],
];

// ==========================================
// PRINT SETUP (A4 page size can't be set with utility classes)
// ==========================================

const printCss = `
  @page { size: A4; margin: 0; }
  @media print {
    html, body { margin: 0; padding: 0; background: #fff; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
`;

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

const Divider = () => (
  <span className="mx-2 text-slate-500" aria-hidden="true">
    |
  </span>
);

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-slate-900 underline decoration-slate-400 underline-offset-2 hover:decoration-slate-900"
  >
    {children}
  </a>
);

const Section = ({ title, children }) => (
  <section className="min-w-0">
    <h2 className="border-b-[1.5px] border-slate-700 pb-0.5 text-[11.5pt] font-bold uppercase tracking-wider text-slate-950">
      {title}
    </h2>
    <div className="mt-1.5">{children}</div>
  </section>
);

// ==========================================
// PROJECT COMPONENT
// ==========================================

const Project = ({ project }) => {
  const links = [
    ["Live", project.live],
    ["Client", project.client],
    ...(project.server ? [["Server", project.server]] : []),
  ];

  return (
    <article className="min-w-0 break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h3 className="text-[11pt] font-bold leading-tight text-slate-950">
          {project.name}
          <span className="font-semibold text-slate-700">
            {" "}
            – {project.subtitle}
          </span>
        </h3>

        <nav
          aria-label={`${project.name} project links`}
          className="flex items-center text-[10pt]"
        >
          {links.map(([label, url], index) => (
            <React.Fragment key={label}>
              {index > 0 && <Divider />}
              <ExternalLink href={url}>{label}</ExternalLink>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <p className="mt-0.5 text-[10.5pt] leading-snug text-slate-800">
        <strong className="font-bold text-slate-950">Tech Stack:</strong>{" "}
        {project.tech}
      </p>

      <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-[10.5pt] leading-snug text-slate-800 marker:text-slate-700">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
};

// ==========================================
// MAIN RESUME COMPONENT
// ==========================================

const Resume = () => (
  <>
    <style>{printCss}</style>

    <main className="mx-auto box-border w-full max-w-[210mm] bg-white px-[14mm] py-[10mm] font-sans text-slate-900 print:h-[296mm] print:w-[210mm] print:max-w-none print:overflow-hidden">
      {/* HEADER - CENTER ALIGNED */}
      <header className="border-b-2 border-slate-800 pb-3 text-center">
        <h1 className="text-[26pt] font-extrabold leading-tight tracking-tight text-slate-950">
          {profile.name}
        </h1>

        <p className="mt-1 text-[12pt] font-semibold text-slate-700">
          {profile.role}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-y-1 text-[10.5pt] text-slate-800">
          <span>{profile.location}</span>
          <Divider />
          <a href={`tel:${profile.phone}`} className="hover:underline">
            {profile.phone}
          </a>
          <Divider />
          <a href={`mailto:${profile.email}`} className="hover:underline">
            {profile.email}
          </a>
        </div>

        <nav
          aria-label="Professional profiles"
          className="mt-1.5 flex flex-wrap items-center justify-center text-[10.5pt]"
        >
          {profile.links.map(([label, url], index) => (
            <React.Fragment key={url}>
              {index > 0 && <Divider />}
              <ExternalLink href={url}>{label}</ExternalLink>
            </React.Fragment>
          ))}
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <div className="mt-4 flex flex-col gap-4">
        <Section title="Career Objective">
          <p className="text-[10.5pt] leading-[1.45] text-slate-800">
            {objective}
          </p>
        </Section>

        <Section title="Skills">
          <div className="space-y-1">
            {skills.map(([category, items]) => (
              <p
                key={category}
                className="text-[10.5pt] leading-snug text-slate-800"
              >
                <strong className="font-bold text-slate-950">
                  {category}:
                </strong>{" "}
                {items}
              </p>
            ))}
          </div>
        </Section>

        <Section title="Projects">
          <div className="flex flex-col gap-3">
            {projects.map((project) => (
              <Project key={project.name} project={project} />
            ))}
          </div>
        </Section>

        <Section title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-[11pt] font-bold leading-tight text-slate-950">
              {education.degree}
            </h3>
            <span className="shrink-0 text-[10.5pt] font-semibold text-slate-800">
              {education.date}
            </span>
          </div>
          <p className="mt-0.5 text-[10.5pt] leading-snug text-slate-800">
            {education.institution}
          </p>
        </Section>

        <Section title="Languages">
          <ul className="flex flex-wrap gap-x-12 gap-y-1 text-[10.5pt] text-slate-800">
            {languages.map(([language, level]) => (
              <li key={language}>
                <strong className="font-bold text-slate-950">
                  {language}:
                </strong>{" "}
                {level}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </main>
  </>
);

export default Resume;