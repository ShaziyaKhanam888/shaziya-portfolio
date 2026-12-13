import React, { useState } from "react";
import "./index.css";

const PORTFOLIO_DATA = {
  name: "Shaziya Khanam",
  role: "Frontend Developer",
  tagline:
    "B.Tech graduate building clean, fast, and responsive web interfaces with React.js, Next.js, and Tailwind CSS.",
  email: "khanamshaziya888@gmail.com",
  github: "https://github.com/ShaziyaKhanam888",
  linkedin: "https://www.linkedin.com/in/shaziya-khanam-26ba48258",
  location: "Remote / Anywhere",
  experience: [
    {
      role: "Frontend Developer Intern",
      company: "TimesAspire",
      period: "2026 – Present",
      type: "Remote",
      points: [
        "Maintain and update the company's official production web application built with React.js and React Router.",
        "Improve page responsiveness, UI components, and asset delivery workflows across live event pages.",
        "Collaborate on digital presence and technical updates for flagship B2B summits.",
      ],
    },
  ],
  skills: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Java",
    "Tailwind CSS",
    "HTML5 & CSS3",
    "MySQL",
    "Git & GitHub",
    "REST APIs",
  ],
  projects: [
    {
      title: "Product Admin Dashboard",
      description:
        "A responsive SaaS-style admin interface for managing product inventory, order metrics, and user roles with clean data tables and dynamic filtering.",
      highlights: [
        "Built reusable table, modal, and filter components using Next.js and Tailwind CSS",
        "Implemented real-time search, category filtering, and CRUD state updates",
        "Designed mobile-first responsive sidebar navigation and summary KPI cards",
      ],
      tech: [
        "Next.js 14+ (App Router)",
        "Tailwind CSS",
        "JavaScript",
        "State Management",
      ],
      liveUrl: "https://product-admin-dasboard.netlify.app/login",
      githubUrl: "https://github.com/ShaziyaKhanam888/Product-Admin_Dasboard",
    },
    {
      title: "Course Explorer Web App",
      description:
        "An interactive learning catalog platform allowing users to browse courses, filter by skill level and category, and inspect structured curriculum modules.",
      highlights: [
        "Created fast client-side search and multi-tag filtering for seamless course discovery",
        "Structured clean detail views with module breakdowns and bookmarking state",
        "Optimized layout and typography for high readability across desktop and mobile",
      ],
      tech: ["React.js", "Tailwind CSS", "REST API", "Responsive UI"],
      liveUrl: "https://course-explorer.netlify.app/",
      githubUrl: "https://github.com/ShaziyaKhanam888/Course_Explorer",
    },
  ],
};

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO_DATA.email,
  )}&su=${encodeURIComponent("Frontend Developer Opportunity")}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Top Navbar */}
      <header className="sticky top-0 z-10 bg-slate-50/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#"
            className="font-semibold text-lg tracking-tight text-slate-900"
          >
            {PORTFOLIO_DATA.name}
          </a>
          <nav className="flex items-center gap-5 sm:gap-6 text-sm font-medium text-slate-600">
            <a href="#experience" className="hover:text-slate-900 transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-slate-900 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-slate-900 transition">
              Skills
            </a>
            <a href="#contact" className="hover:text-slate-900 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-24">
        {/* Hero Section */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Available for Remote Frontend Roles
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Hi, I’m {PORTFOLIO_DATA.name}.
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-slate-700">
              {PORTFOLIO_DATA.role}
            </p>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {PORTFOLIO_DATA.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              Email Me
            </a>
            <button
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-medium hover:bg-slate-100 transition cursor-pointer"
            >
              {copied ? "✓ Email Copied!" : "Copy Email"}
            </button>
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-medium hover:bg-slate-100 transition"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-medium hover:bg-slate-100 transition"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-8">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Experience
            </h2>
          </div>

          <div className="space-y-6">
            {PORTFOLIO_DATA.experience.map((exp, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 shadow-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-slate-700">
                      {exp.company} ·{" "}
                      <span className="text-slate-500">{exp.type}</span>
                    </p>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 w-fit">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside pt-1">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="space-y-8">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured Projects
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selected frontend applications focused on clean UI architecture
              and usability.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm hover:border-slate-300 transition space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 transition"
                    >
                      Live Demo ↗
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                    >
                      Source Code
                    </a>
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside">
                  {project.highlights.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {PORTFOLIO_DATA.skills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-medium text-slate-800 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="bg-white border border-slate-200 rounded-xl p-8 space-y-4"
        >
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Let’s Connect
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
            Looking for a frontend developer to help ship clean React/Next.js
            interfaces faster? Feel free to reach out directly via email.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition"
            >
              Open in Gmail ↗
            </a>
            <button
              onClick={handleCopyEmail}
              className="px-4 py-2.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-800 text-sm font-medium hover:bg-slate-200 transition cursor-pointer"
            >
              {copied
                ? "✓ Copied: " + PORTFOLIO_DATA.email
                : PORTFOLIO_DATA.email}
            </button>
            <span className="text-sm text-slate-500 pl-1">
              {PORTFOLIO_DATA.location}
            </span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 mt-12">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name}.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
