import { useState } from "react";

export default function PortfolioWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "Smart Attendance Management System",
      description:
        "Developed a role-based attendance management platform for students, faculty, and admin. Implemented attendance tracking, report management, and a clean dashboard-based workflow using Firebase services.",
      tech: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
      live: "#",
      github: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Designed and developed a personal portfolio website to present my skills, projects, and contact details through a modern responsive interface.",
      tech: ["React", "Tailwind CSS", "TypeScript"],
      live: "#",
      github: "#",
    },
    {
      title: "Stock Price Prediction System",
      description:
        "Built an interactive machine learning project for stock analysis and prediction with dashboard-style visualization using Python and Streamlit.",
      tech: ["Python", "Streamlit", "Machine Learning"],
      live: "#",
      github: "#",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Firebase",
    "Python",
    "Machine Learning",
    "Git",
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.15),transparent_60%)]" />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-wide">Sanjay Portfolio</h1>

          <nav className="hidden gap-6 text-sm md:flex">
            <a
              href="#about"
              className="transition duration-200 hover:text-cyan-300"
            >
              About
            </a>
            <a
              href="#projects"
              className="transition duration-200 hover:text-cyan-300"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="transition duration-200 hover:text-cyan-300"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="transition duration-200 hover:text-cyan-300"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-white/10 px-3 py-2 text-sm transition hover:bg-white/5 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4 text-sm">
              <a
                href="#about"
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 transition hover:bg-white/5 hover:text-cyan-300"
              >
                About
              </a>
              <a
                href="#projects"
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 transition hover:bg-white/5 hover:text-cyan-300"
              >
                Projects
              </a>
              <a
                href="#skills"
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 transition hover:bg-white/5 hover:text-cyan-300"
              >
                Skills
              </a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="rounded-lg px-2 py-3 transition hover:bg-white/5 hover:text-cyan-300"
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">
              Hello, I&apos;m
            </p>

            <h2 className="bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-4xl font-extrabold leading-tight text-transparent md:text-6xl">
              Sanjay
            </h2>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              A Computer Science student and developer passionate about building
              modern web applications, Firebase-based systems, and AI-powered
              projects.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                React Developer
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                Firebase Projects
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                AI Enthusiast
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition duration-300 hover:scale-105 hover:shadow-cyan-400/40"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="rounded-2xl border border-cyan-400 px-6 py-3 font-semibold text-cyan-300 transition duration-300 hover:bg-cyan-400/10"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="rounded-2xl border border-white/20 px-6 py-3 font-semibold transition duration-300 hover:bg-white/5"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl">
              <div className="mb-6 flex justify-center">
                <img
                  src="/profile.jpg"
                  alt="Sanjay"
                  className="h-28 w-28 rounded-full border border-white/20 object-cover shadow-lg"
                />
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-slate-900 p-4">
                  <p className="text-sm text-slate-400">Education</p>
                  <p className="mt-1 text-lg font-semibold">
                    B.Tech / CSE Student
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900 p-4">
                  <p className="text-sm text-slate-400">Focus</p>
                  <p className="mt-1 text-lg font-semibold">
                    Web Development, Firebase, AI Projects
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-900 p-4">
                  <p className="text-sm text-slate-400">Goal</p>
                  <p className="mt-1 text-lg font-semibold">
                    To become a skilled software engineer and build impactful
                    applications
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <h3 className="text-3xl font-bold tracking-tight">About Me</h3>
            <p className="mt-4 max-w-3xl leading-8 text-slate-300">
              I am a passionate and dedicated student developer interested in
              creating responsive websites, software solutions, and AI-powered
              systems. I enjoy learning new technologies and building projects
              that solve real-world problems with clean design and practical
              functionality.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h3 className="text-3xl font-bold tracking-tight">What I Do</h3>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">Web Development</h4>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                I build responsive and modern web applications using React,
                TypeScript, and Tailwind CSS.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">Firebase Applications</h4>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                I create real-time systems with Firebase Authentication,
                Firestore, Hosting, and cloud-based workflows.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold">AI Projects</h4>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                I work on AI-powered projects and practical solutions using
                machine learning and modern tools.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8">
            <h3 className="text-3xl font-bold tracking-tight">Projects</h3>
            <p className="mt-2 text-slate-300">
              Here are some of the projects I have worked on.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/10 hover:shadow-cyan-400/10"
              >
                <h4 className="text-xl font-semibold">{project.title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex gap-4">
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-cyan-300 hover:underline"
                    >
                      Live Demo →
                    </a>
                  )}

                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-slate-300 hover:underline"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
          <h3 className="text-3xl font-bold tracking-tight">Skills</h3>
          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <h3 className="text-3xl font-bold tracking-tight">Contact</h3>
            <p className="mt-4 text-slate-300">
              Feel free to connect with me for collaboration, projects, or
              opportunities.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-slate-200">
              <a
                href="mailto:sanjaynaikbanavath@gmail.com"
                className="hover:text-cyan-300"
              >
                📧 sanjaynaikbanavath@gmail.com
              </a>

              <a
                href="https://github.com/sanjayy24"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-300"
              >
                💻 GitHub Profile
              </a>

              <a
                href="https://www.linkedin.com/in/sanjay-banavath-461255332/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-300"
              >
                🔗 LinkedIn Profile
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-300"
              >
                📄 View Resume
              </a>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}