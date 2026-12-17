import Image from "next/image";

const RESUME_HREF = "/files/Gwyneth%20Christine%20M.%20Pen%CC%83a%20Resume.pdf";

const experience = [
  {
    role: "Software Engineer",
    company: "Titanium Technologies Inc.",
    period: "Jul 2022 – Present",
    points: [
      "Built and optimised RESTful API endpoints in Python (Flask and FastAPI) for secure, efficient data exchange.",
      "Developed modular Angular features for an HRIS web application supporting enterprise HR workflows.",
      "Built dynamic UI components integrated with backend workflows and data services.",
      "Diagnosed and resolved system bugs to maintain application stability and improve performance.",
    ],
  },
  {
    role: "Frontend Intern",
    company: "Toro Cloud",
    period: "Feb 2022 – Apr 2022",
    points: [
      "Developed and maintained CRUD applications using AngularJS, ensuring user interface consistency and efficiency.",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "PeoplePerHour",
    period: "Sep 2020 – Apr 2022",
    points: [
      "Translated Figma designs into responsive web pages using HTML, CSS, JavaScript, and Bootstrap.",
      "Created custom WordPress sites with Divi and Elementor aligned to client branding.",
      "Troubleshot payment integration issues on e-commerce websites.",
    ],
  },
];

const projects = [
  {
    name: "StreakChain",
    href: "https://streakchain.vercel.app/",
    description:
      "A habit-tracking web app. Users create daily habits with a monthly frequency goal, log each day they complete a habit, and review their progress through a monthly tracker, an annual overview, and a statistics dashboard. Users can also keep notes for each month.",
    tech: ["Angular", "FastAPI", "PostgreSQL", "SQLAlchemy"],
  },
];

const skills = [
  { category: "Frontend", items: ["Angular", "Ionic", "HTML", "CSS", "JavaScript"] },
  { category: "Backend", items: ["Python", "Flask", "FastAPI"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"] },
  { category: "Tools & AI", items: ["Git", "Claude Code"] },
];

const education = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Holy Angel University — Angeles City, Pampanga",
    period: "Jun 2022",
  },
  {
    degree: "Senior High School, STEM Strand (Academic Track)",
    school: "Saint Anthony College of Technology — Mabalacat City, Pampanga",
    period: "Apr 2018",
  },
];

const links = [
  { label: "Email", value: "gwenpena21@gmail.com", href: "mailto:gwenpena21@gmail.com" },
  { label: "LinkedIn", value: "linkedin.com/in/gwyneth-pena", href: "https://linkedin.com/in/gwyneth-pena" },
  { label: "GitHub", value: "github.com/gwyneth-pena", href: "https://github.com/gwyneth-pena" },
];

const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const eyebrow =
  "mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400";

const card =
  "rounded-2xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-violet-500/50";

const chip =
  "rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-200";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[600px] overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-400/30 via-fuchsia-400/20 to-sky-400/30 blur-3xl dark:from-violet-600/20 dark:via-fuchsia-600/10 dark:to-sky-600/20" />
      </div>

      <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-zinc-50/70 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/70">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight">
            <Image 
              src="/images/gwyneth-pena-monogram.png"
              alt="Gwyneth Peña"
              width={60}
              height={60}
              className="rounded-full"
            />
          </a>
          <ul className="hidden gap-7 text-sm text-zinc-600 md:flex dark:text-zinc-400">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-zinc-950 dark:hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Resume
          </a>
        </nav>
      </header>

      <main className="relative mx-auto w-full max-w-5xl flex-1 px-6">
        <section id="top" className="grid gap-12 pt-24 pb-28 md:grid-cols-[1fr_auto] md:items-center md:gap-16 lg:gap-28">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Software Engineer
            </span>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-sky-400">
                Gwyneth
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              I build single-page applications and RESTful APIs with a focus on modular architecture, maintainable
              codebases, and data reliability.
            </p>
            <p className="mt-3 text-sm text-zinc-500">Mabalacat City, Pampanga, Philippines</p>
            <div className="mt-10 flex flex-wrap gap-3 text-sm font-medium">
              <a
                href="#contact"
                className="rounded-full bg-zinc-900 px-6 py-3 text-zinc-50 shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Get in touch
              </a>
              <a
                href={RESUME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-300 bg-white/60 px-6 py-3 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/60 dark:hover:border-zinc-500"
              >
                View resume ↗
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="h-56 w-56 rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-500 p-[2px] shadow-2xl shadow-fuchsia-500/20">
              <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-zinc-200 dark:bg-zinc-800">
                <Image
                  src="/images/gwyneth-pena.jpeg"
                  alt="Gwyneth Peña"
                  fill
                  sizes="224px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>01 — About</p>
          <p className="max-w-3xl text-2xl leading-relaxed font-light text-zinc-700 dark:text-zinc-300">
            Software engineer with experience building single-page applications and RESTful APIs. Focused on modular
            architecture, maintainable codebases, and data reliability across web applications.
          </p>
        </section>

        <section id="experience" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>02 — Experience</p>
          <ol className="relative space-y-6 border-l border-zinc-200 pl-8 dark:border-zinc-800">
            {experience.map((job) => (
              <li key={`${job.role}-${job.company}`} className="relative">
                <span className="absolute -left-[37px] top-7 h-3 w-3 rounded-full border-2 border-violet-500 bg-zinc-50 dark:bg-zinc-950" />
                <article className={card}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="font-medium text-violet-600 dark:text-violet-400">{job.company}</p>
                    </div>
                    <span className="mt-1 whitespace-nowrap rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 sm:mt-0 dark:bg-zinc-800 dark:text-zinc-400">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-zinc-700 dark:text-zinc-300">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-7">
                        <span className="mt-3 h-1 w-1 flex-none rounded-full bg-fuchsia-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>03 — Projects</p>
          <div className="grid gap-4">
            {projects.map((project) => (
              <article key={project.name} className={card}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap text-sm font-medium text-violet-600 hover:underline dark:text-violet-400"
                  >
                    Live demo ↗
                  </a>
                </div>
                <p className="mt-3 leading-7 text-zinc-700 dark:text-zinc-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className={chip}>
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>04 — Skills</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className={card}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className={chip}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>05 — Education</p>
          <div className="grid gap-4">
            {education.map((item) => (
              <article key={item.degree} className={`${card} flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between`}>
                <div>
                  <h3 className="font-semibold">{item.degree}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{item.school}</p>
                </div>
                <span className="whitespace-nowrap text-sm text-zinc-500">{item.period}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pb-28">
          <p className={eyebrow}>06 — Contact</p>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white/70 p-8 shadow-sm backdrop-blur sm:p-12 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/20 to-sky-500/20 blur-3xl" />
            <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s work together.</h2>
            <p className="relative mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
              Open to conversations about software engineering roles and web projects. Email is the best way to reach me.
            </p>
            <ul className="relative mt-10 grid gap-3 sm:grid-cols-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-violet-500/50"
                  >
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500">{link.label}</span>
                      <span className="block text-sm font-medium break-all">{link.value}</span>
                    </span>
                    <span className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-600">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/70 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800/70">
        © Gwyneth Christine M. Peña
      </footer>
    </div>
  );
}
