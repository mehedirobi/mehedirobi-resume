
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
  "Aspiring Software Engineer with practical experience building responsive web applications and full-stack solutions using JavaScript technologies. Skilled in React.js, Node.js, Express.js, MongoDB, REST API integration, and authentication. Focused on problem-solving, clean code, and developing user-friendly applications. Seeking an entry-level software engineering opportunity to contribute to real-world projects and strengthen technical skills.";

// ---------- Technical Skills ----------
const skills = [
  ["Programming", "JavaScript (ES6+), HTML5, CSS3"],
  ["Frontend", "React.js, Next.js (Basics), Tailwind CSS, Responsive Design"],
  ["Backend", "Node.js, Express.js, RESTful APIs"],
  ["Database & Authentication", "MongoDB, Firebase Authentication"],
  [
    "Technical Concepts",
    "CRUD, API Integration, Authentication, Authorization, Role-Based Access Control",
  ],
  ["Tools & Platforms", "Git, GitHub, VS Code, Netlify, Vercel"],
];

// ---------- Project Technologies ----------
const TECH = "React.js, Node.js, Express.js, MongoDB, Firebase";

// ---------- Projects ----------
const projects = [
  {
    name: "GadgetGoods – E-commerce Platform",
    live: "https://gadget-goods.netlify.app/",
    client: "https://github.com/mehedirobi/gadget-goods",
    tech: "React.js, Tailwind CSS, Firebase, JavaScript",
    points: [
      "Built a responsive electronics storefront with product discovery, category filtering, sorting, and product details.",
      "Implemented cart, wishlist, promotional features, and Firebase Authentication with Google sign-in.",
    ],
  },
  {
    name: "Khelaro – Turf Booking Platform",
    live: "https://khelaro-project.netlify.app/",
    client: "https://github.com/mehedirobi/khelaro-client",
    server: "https://github.com/mehedirobi/khelaro-server",
    tech: TECH,
    points: [
      "Developed a full-stack sports venue booking platform with turf discovery, reservations, and time-slot management.",
      "Built customer and owner dashboards with role-based access, REST APIs, and MongoDB integration.",
    ],
  },
  {
    name: "UrbanFix – Civic Issue Reporting Platform",
    live: "https://urbanfix-project-01.netlify.app/",
    client: "https://github.com/mehedirobi/urban-fix",
    server: "https://github.com/mehedirobi/urban-fix-server",
    tech: TECH,
    points: [
      "Created a platform for citizens to report, track, and manage infrastructure-related issues.",
      "Implemented Firebase Authentication, protected routes, and MongoDB-backed REST APIs.",
    ],
  },
];

// ---------- Education ----------
const education = {
  degree: "Diploma in Computer Science & Technology (CST)",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET), Dhaka, Bangladesh",
  date: "2027 (Expected)",
};

// ---------- Languages ----------
const languages = [
  ["Bengali", "Native"],
  ["English", "Intermediate"],
];

// ---------- Reusable Components ----------
const Section = ({ title, children }) => (
  <section className="min-w-0">
    <h2 className="mb-1.5 border-b border-slate-300 pb-1 text-[11pt] font-bold uppercase tracking-[0.7px] text-slate-950">
      {title}
    </h2>
    {children}
  </section>
);

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-blue-800 underline-offset-2 hover:underline print:text-slate-900"
  >
    {children}
  </a>
);

const Divider = () => (
  <span className="mx-1 text-slate-400" aria-hidden="true">
    |
  </span>
);

const Project = ({ project }) => {
  const links = [
    ["Live", project.live],
    ["Client", project.client],
    ...(project.server ? [["Server", project.server]] : []),
  ];

  return (
    <article className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
        <h3 className="text-[10.5pt] font-bold leading-tight text-slate-950">
          {project.name}
        </h3>

        <nav
          aria-label={`${project.name} project links`}
          className="flex flex-wrap items-center text-[8.5pt]"
        >
          {links.map(([label, url], index) => (
            <React.Fragment key={label}>
              {index > 0 && <Divider />}
              <ExternalLink href={url}>{label}</ExternalLink>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <p className="mt-1 text-[9.5pt] leading-[1.3] text-slate-800">
        <strong className="font-bold text-slate-950">
          Tech:
        </strong>{" "}
        {project.tech}
      </p>

      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.5pt] leading-[1.3] text-slate-800 marker:text-slate-500">
        {project.points.map((point) => (
          <li key={point} className="pl-0.5">
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
};

// ---------- Main Resume Component ----------
const Resume = () => (
  <main className="mx-auto my-4 box-border min-h-[297mm] w-full max-w-[210mm] bg-white px-[12mm] py-[8mm] font-sans text-[10pt] font-medium leading-[1.35] text-slate-900 print:my-0 print:min-h-[297mm] print:w-full print:max-w-none print:px-[12mm] print:py-[8mm]">
    {/* Header */}
    <header className="pb-3 text-center">
      <h1 className="text-[22pt] font-bold leading-tight tracking-[-0.4px] text-slate-950">
        {profile.name}
      </h1>

      <p className="mt-1 text-[11.5pt] font-bold tracking-[0.5px] text-slate-700">
        {profile.role}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[9.5pt] font-semibold text-slate-800">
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
        className="mt-1.5 flex flex-wrap items-center justify-center text-[9.5pt]"
      >
        {profile.links.map(([label, url], index) => (
          <React.Fragment key={url}>
            {index > 0 && <Divider />}
            <ExternalLink href={url}>{label}</ExternalLink>
          </React.Fragment>
        ))}
      </nav>
    </header>

    <div className="flex flex-col gap-[10px]">
      {/* Career Objective */}
      <Section title="Career Objective">
        <p className="text-justify text-[10pt] font-medium leading-[1.4] text-slate-900">
          {objective}
        </p>
      </Section>

      {/* Skills */}
      <Section title="Skills">
        <div className="space-y-1">
          {skills.map(([category, items]) => (
            <p
              key={category}
              className="text-[9.8pt] font-medium leading-[1.3] text-slate-900"
            >
              <strong className="font-bold text-slate-950">
                {category}:
              </strong>{" "}
              {items}
            </p>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section title="Projects">
        <div className="flex flex-col gap-[10px]">
          {projects.map((project) => (
            <Project key={project.name} project={project} />
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section title="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-[10.5pt] font-bold leading-tight text-slate-950">
            {education.degree}
          </h3>

          <span className="shrink-0 text-[9.5pt] font-bold text-slate-800">
            {education.date}
          </span>
        </div>

        <p className="mt-1 text-[9.8pt] font-medium leading-[1.4] text-slate-800">
          {education.institution}
        </p>
      </Section>

      {/* Languages */}
      <Section title="Languages">
        <ul className="flex flex-wrap gap-x-10 gap-y-1 text-[10pt] font-medium text-slate-900">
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
);

export default Resume;
