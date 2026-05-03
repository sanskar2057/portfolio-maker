"use client";

import { useState } from "react";

const experiences = [
  {
    role: "QA & Production Officer",
    company: "DeepJyoti Group & Food Product Co. P. Ltd.",
    date: "Jan 2025 – Present",
    location: "Kathmandu",
    points: [
      "Implement ISO 22000, HACCP, GMP, and hygiene standards in meat processing operations.",
      "Conduct inspections, audits, and risk assessments for food safety compliance.",
      "Maintain audit-ready documentation and product traceability.",
      "Train and supervise staff on hygiene, safety, and operational best practices.",
    ],
  },
  {
    role: "QC Officer",
    company: "Zest Laboratories & Research Center P. Ltd.",
    date: "Jan 2024 – Jan 2025",
    location: "Bhaktapur",
    points: [
      "Performed food and water sample testing as per ISO/IEC 17025 standards.",
      "Maintained calibration, verification, and lab documentation.",
      "Supported audits and corrective action processes.",
    ],
  },
  {
    role: "Intern",
    company: "Shubharambha Dairy and AgroVet Research P. Ltd.",
    date: "Oct 2022 – Dec 2022",
    location: "Kavrepalanchowk",
    points: [
      "Assisted in quality testing of raw milk and dairy products.",
      "Monitored CCPs during pasteurization, homogenization, and storage.",
      "Supported HACCP and GMP implementation.",
    ],
  },
];

const skills = [
  "GMP",
  "HACCP",
  "ISO 22000",
  "ISO/IEC 17025",
  "Food Safety",
  "Quality Control",
  "Quality Assurance",
  "Risk Assessment",
  "Audit Documentation",
  "SOP Development",
  "CCP Monitoring",
  "Production Planning",
  "Microsoft Office",
  "IBM SPSS",
  "Design Expert",
  "Team Management",
];

const certifications = [
  "FSMS Internal Auditor — Quality Excel",
  "Industry Expectations and Basic Lean Six Sigma — Globus Certification",
  "PC Technician — National Institute of Information Technology, Delhi",
];

const projects = [
  {
    title: "Inspecting Officer",
    desc: "Worked as a quality inspecting officer for Baltic Control Nepal.",
  },
  {
    title: "Product Development",
    desc: "Development and evaluation of Phaseolus vulgaris L. enriched cookies.",
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8faf7] text-[#1f2a24]">
      <Navbar />

      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#123524] via-[#1f5f3b] to-[#8fbf5f] text-white"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-32 md:grid-cols-[1.2fr_0.8fr] md:pb-32 md:pt-40">
          <div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-100">
              Food Technology • QA/QC • Production
            </p>

            <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
              Madhusudan Pokharel
            </h1>

            <p className="mt-5 text-xl font-medium text-green-50">
              QA/QC & Production Officer
            </p>

            <p className="mt-6 max-w-2xl text-base leading-8 text-green-50/90 md:text-lg">
              Food QC, QA, and production professional experienced in GMP, HACCP,
              ISO 22000 systems, audits, SOP development, CCP monitoring, and
              audit-ready documentation for safe and efficient food processing.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:msnpkrl@gmail.com"
                className="rounded-full bg-white px-6 py-3 font-semibold text-[#1f5f3b] transition-all duration-300 hover:-translate-y-1 hover:bg-green-50 hover:shadow-xl"
              >
                Contact Me
              </a>

              <a
                href="#experience"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
              >
                View Experience
              </a>
              <a
                href="https://www.linkedin.com/in/madhusudan-p-60b0082a5/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* <div className="flex justify-center md:justify-end">
            <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-white/30 bg-white/10 shadow-2xl md:h-96 md:w-96">
              <img
                src="/madhusudan.jpg"
                alt="Madhusudan Pokharel"
                className="h-full w-full object-cover"
              />
            </div>
          </div> */}

        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">
        <InfoCard label="Email" value="msnpkrl@gmail.com" />
        <InfoCard label="Phone" value="+977-9848683601" />
        <InfoCard label="Location" value="Kathmandu, Bagmati" />
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12">
        <SectionTitle
          eyebrow="About"
          title="Committed to food safety, quality, and continuous improvement."
        />

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <p className="text-lg leading-8 text-gray-700">
            Madhusudan Pokharel is a Food Technology graduate with practical
            experience in quality control, quality assurance, laboratory
            testing, production supervision, hygiene monitoring, and regulatory
            compliance. He works closely with production, procurement, logistics,
            and QA teams to maintain safe, traceable, and efficient food
            operations.
          </p>
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12"
      >
        <SectionTitle eyebrow="Experience" title="Professional Experience" />

        <div className="mt-10 space-y-6">
          {experiences.map((item) => (
            <div
              key={item.company}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex flex-col justify-between gap-3 md:flex-row">
                <div>
                  <h3 className="text-2xl font-bold">{item.role}</h3>
                  <p className="mt-1 font-medium text-[#1f6b3f]">
                    {item.company}
                  </p>
                </div>

                <div className="text-sm text-gray-500 md:text-right">
                  <p>{item.date}</p>
                  <p>{item.location}</p>
                </div>
              </div>

              <ul className="mt-5 list-disc space-y-2 pl-5 text-gray-700">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12">
        <SectionTitle eyebrow="Skills" title="Core Skills" />

        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1f5f3b] shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1f5f3b] hover:text-white hover:shadow-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section
        id="education"
        className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-6 py-12 md:grid-cols-2"
      >
        <div>
          <SectionTitle eyebrow="Education" title="Academic Background" />

          <div className="mt-8 space-y-4">
            <Education
              school="National College of Food Science and Technology"
              degree="Bachelor's in Food Technology"
              year="2023"
            />
            <Education
              school="Ed Mark Academy"
              degree="Intermediate in Science"
              year="2018"
            />
            <Education
              school="Gyankunj Higher Secondary School"
              degree="School Leaving Certificate"
              year="2015"
            />
          </div>
        </div>

        <div>
          <SectionTitle eyebrow="Certifications" title="Training & Courses" />

          <div className="mt-8 space-y-4">
            {certifications.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white p-5 font-medium shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-12"
      >
        <SectionTitle eyebrow="Projects" title="Selected Work" />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-3 leading-7 text-gray-700">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16"
      >
        <div className="rounded-[2rem] bg-[#123524] p-8 text-white md:p-12">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let’s connect for food safety, QA/QC, and production opportunities.
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:msnpkrl@gmail.com"
              className="rounded-full bg-white px-6 py-3 font-semibold text-[#123524] transition-all duration-300 hover:-translate-y-1 hover:bg-green-50 hover:shadow-xl"
            >
              Email Madhusudan
            </a>

            <a
              href="tel:+9779848683601"
              className="rounded-full border border-white/30 px-6 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Madhusudan Pokharel. All rights reserved.
      </footer>
    </main>
  );
}

function LogoMark() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#123524] shadow-md transition duration-300 group-hover:rotate-3 group-hover:scale-105">
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="2" width="60" height="60" rx="18" fill="#f8faf7" />

        {/* M */}
        <path
          d="M10 46V18H16L24 31L32 18H38V46H32V28L25 39H23L16 28V46H10Z"
          fill="#123524"
        />

        {/* P */}
        <path
          d="M42 46V18H51C57 18 60 22 60 28C60 34 57 38 51 38H48V46H42ZM48 33H50.5C53.5 33 55 31.3 55 28C55 24.7 53.5 23 50.5 23H48V33Z"
          fill="#1f6b3f"
        />
      </svg>
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#123524]/90 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="group flex items-center gap-3"
          onClick={handleClose}
        >
          <LogoMark />

          <div>
            <p className="text-lg font-bold leading-none transition duration-300 group-hover:text-green-100">
              Madhusudan
            </p>
            <p className="mt-1 text-xs font-medium text-green-100">
              Food Technologist
            </p>
          </div>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/85 transition duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.linkedin.com/in/madhusudan-p-60b0082a5/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-white/85 transition duration-300 hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="mailto:msnpkrl@gmail.com"
            className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#123524] transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-50 hover:shadow-lg"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
        >
          <span className="text-2xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#123524] px-6 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleClose}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/90 transition duration-300 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <a
              href="mailto:msnpkrl@gmail.com"
              onClick={handleClose}
              className="mt-2 rounded-full bg-white px-5 py-3 text-center text-sm font-bold text-[#123524] transition duration-300 hover:bg-green-50"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </p>
      <p className="mt-2 font-bold text-[#1f5f3b]">{value}</p>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#5f8f3b]">
        {eyebrow}
      </p>

      <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Education({
  school,
  degree,
  year,
}: {
  school: string;
  degree: string;
  year: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex justify-between gap-4">
        <div>
          <h3 className="font-bold">{school}</h3>
          <p className="mt-1 text-gray-600">{degree}</p>
        </div>

        <p className="font-semibold text-[#1f6b3f]">{year}</p>
      </div>
    </div>
  );
}