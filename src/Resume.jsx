import React, { useEffect } from "react";

// DATA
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

const PAGE_TITLE = `${profile.name} – Aspiring Software Engineer Resume`;
const PAGE_DESCRIPTION =
  "Resume of Mehedi Hasan Robi, an aspiring Software Engineer experienced in building responsive web applications and REST APIs with JavaScript, React.js, Node.js, Express.js, and MongoDB.";

  // Career Objective
const summary =
  "Aspiring Software Engineer with a background in building responsive web applications and REST APIs, with working knowledge of both frontend and backend development. Committed to problem-solving, clean and maintainable code, and continuous learning. Looking to contribute to real-world software projects within a collaborative engineering team.";

  // Skills
const skills = [
  [
    "Frontend",
    "HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS, Next.js (Basics), Responsive Design",
  ],
  ["Backend", "Node.js, Express.js, REST APIs"],
  ["Database & Authentication", "MongoDB, Firebase Authentication"],
  [
    "Core Concepts",
    "CRUD Operations, API Integration, Authentication, Authorization, Role-Based Access Control",
  ],
  ["Tools & Platforms", "Git, GitHub, VS Code, Netlify, Vercel"],
];

const FULL_STACK = "React.js, Node.js, Express.js, MongoDB, Firebase";

// Projects
const projects = [
  {
    name: "GadgetGoods",
    subtitle: "Electronics E-commerce Platform",
    tech: "React.js, JavaScript, Tailwind CSS, Firebase",
    links: [
      ["Live", "https://gadget-goods.netlify.app/"],
      ["GitHub", "https://github.com/mehedirobi/gadget-goods"],
    ],
    points: [
      "Developed a responsive storefront with product discovery, category filtering, sorting, and detailed product pages.",
      "Implemented a shopping cart, wishlist, and promotional features.",
      "Integrated Firebase Authentication with Google sign-in.",
    ],
  },
  {
    name: "Khelaro",
    subtitle: "Turf Booking Platform",
    tech: FULL_STACK,
    links: [
      ["Live", "https://khelaro-project.netlify.app/"],
      ["Client", "https://github.com/mehedirobi/khelaro-client"],
      ["Server", "https://github.com/mehedirobi/khelaro-server"],
    ],
    points: [
      "Built a full-stack booking platform with turf discovery, reservations, and time-slot management.",
      "Implemented customer and owner dashboards with role-based access control.",
      "Developed REST APIs with MongoDB integration for bookings and venue data.",
    ],
  },
  {
    name: "UrbanFix",
    subtitle: "Civic Issue Reporting Platform",
    tech: FULL_STACK,
    links: [
      ["Live", "https://urbanfix-project-01.netlify.app/"],
      ["Client", "https://github.com/mehedirobi/urban-fix"],
      ["Server", "https://github.com/mehedirobi/urban-fix-server"],
    ],
    points: [
      "Built a platform for citizens to report, track, and manage infrastructure-related issues.",
      "Integrated Firebase Authentication and protected routes.",
      "Connected the client to MongoDB-backed REST APIs.",
    ],
  },
];

// Education
const education = {
  degree: "Diploma in Computer Science & Technology (CST)",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET), Dhaka, Bangladesh",
  date: "Expected 2027",
};

// Languages
const languages = [
  ["Bengali", "Native"],
  ["English", "Intermediate"],
];

// print-specific CSS
const css = `
  .resume-page {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    font-synthesis: none;
  }
  @page { size: A4; margin: 0; }
  @media print {
    html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
    .resume-page {
      width: 210mm !important;
      max-width: none !important;
      margin: 0 !important;
      border: 0 !important;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
`;

// hook to set page title and meta description
const usePageMeta = (title, description) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    const created = !meta;
    const prevContent = meta?.getAttribute("content") ?? null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    return () => {
      document.title = prevTitle;
      if (created) meta.remove();
      else if (prevContent !== null) meta.setAttribute("content", prevContent);
    };
  }, [title, description]);
};

// components
const Separator = () => (
  <span className="mx-2 text-slate-500" aria-hidden="true">
    |
  </span>
);

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-slate-900 underline decoration-slate-400 underline-offset-2 hover:decoration-slate-900"
  >
    {children}
  </a>
);

const LinkList = ({ items, label, className = "" }) => (
  <nav
    aria-label={label}
    className={`flex flex-wrap items-center ${className}`}
  >
    {items.map(([text, url], index) => (
      <React.Fragment key={url}>
        {index > 0 && <Separator />}
        <ExternalLink href={url}>{text}</ExternalLink>
      </React.Fragment>
    ))}
  </nav>
);

const Section = ({ title, children }) => (
  <section className="min-w-0">
    <h2 className="border-b border-slate-800 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-slate-950">
      {title}
    </h2>
    <div className="mt-1.5">{children}</div>
  </section>
);

const Project = ({ project }) => (
  <article className="min-w-0 break-inside-avoid">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
      <h3 className="text-[11pt] font-bold leading-tight text-slate-950">
        {project.name}
        <span className="font-normal text-slate-700">
          {" "}
          – {project.subtitle}
        </span>
      </h3>
      <LinkList
        items={project.links}
        label={`${project.name} links`}
        className="text-[10pt]"
      />
    </div>

    <p className="mt-0.5 text-[10pt] leading-snug text-slate-800">
      <strong className="font-bold text-slate-950">Tech Stack:</strong>{" "}
      {project.tech}
    </p>

    <ul className="mt-0.5 list-disc space-y-px pl-5 text-[10pt] leading-snug text-slate-800 marker:text-slate-700">
      {project.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  </article>
);

// resume page component
const Resume = () => {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION);

  return (
    <div className="min-h-screen bg-slate-100 py-4 sm:py-8 print:min-h-0 print:bg-white print:p-0">
      <style>{css}</style>

      <main className="resume-page mx-auto box-border w-full max-w-[210mm] border border-slate-200 bg-white px-5 py-6 text-slate-900 sm:px-[14mm] sm:py-[10mm]">
        <header className="border-b-2 border-slate-800 pb-3 text-center">
          <h1 className="text-[26pt] font-bold leading-tight tracking-tight text-slate-950">
            {profile.name}
          </h1>
          <p className="mt-1 text-[12pt] font-bold text-slate-700">
            {profile.role}
          </p>

          {/* Plain-text contact details: no tel:/mailto: links */}
          <address className="mt-2.5 flex flex-wrap items-center justify-center gap-y-1 text-[10pt] not-italic text-slate-800">
            <span>{profile.location}</span>
            <Separator />
            <span>{profile.phone}</span>
            <Separator />
            <span>{profile.email}</span>
          </address>

          <LinkList
            items={profile.links}
            label="Professional profiles"
            className="mt-1 justify-center text-[10pt]"
          />
        </header>

        <div className="mt-3.5 flex flex-col gap-3.5">
          <Section title="Career Objective">
            <p className="text-[10.5pt] leading-[1.4] text-slate-800">
              {summary}
            </p>
          </Section>

          <Section title="Skills">
            <div className="space-y-0.5">
              {skills.map(([category, items]) => (
                <p
                  key={category}
                  className="text-[10pt] leading-snug text-slate-800"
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
            <div className="flex flex-col gap-2.5">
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
              <span className="shrink-0 text-[10pt] text-slate-800">
                {education.date}
              </span>
            </div>
            <p className="mt-0.5 text-[10pt] leading-snug text-slate-800">
              {education.institution}
            </p>
          </Section>

          <Section title="Languages">
            <ul className="flex flex-wrap gap-x-10 gap-y-0.5 text-[10pt] text-slate-800">
              {languages.map(([language, level]) => (
                <li key={language}>
                  {language} — {level}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>
    </div>
  );
};

export default Resume;