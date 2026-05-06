"use client";

import {
  getPortfolio,
  seedPortfolio,
  type Blog,
  type PortfolioData,
} from "@/lib/portfolio";
import Image from "next/image";
import { useEffect, useState } from "react";


const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

const DEFAULT_PRIMARY = "#10291d";
const DEFAULT_SECONDARY = "#1f5f3b";

function hexToRgb(hex: string) {
  const cleanHex = hex.replace("#", "");
  const normalized =
    cleanHex.length === 3
      ? cleanHex
        .split("")
        .map((char) => char + char)
        .join("")
      : cleanHex;

  const value = Number.parseInt(normalized, 16);

  if (Number.isNaN(value)) {
    return { r: 16, g: 41, b: 29 };
  }

  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b]
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")}`;
}

function mixColor(colorA: string, colorB: string, weight = 0.5) {
  const a = hexToRgb(colorA);
  const b = hexToRgb(colorB);

  return rgbToHex(
    a.r * (1 - weight) + b.r * weight,
    a.g * (1 - weight) + b.g * weight,
    a.b * (1 - weight) + b.b * weight
  );
}

function alphaColor(color: string, alpha: number) {
  const rgb = hexToRgb(color);
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

export default function Home() {
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  useEffect(() => {
    async function loadPortfolio() {
      await seedPortfolio();
      const data = await getPortfolio();
      setPortfolio(data);
    }

    loadPortfolio();
  }, []);

  if (!portfolio) {
    return (
      <main
        className="flex min-h-screen items-center justify-center px-4 text-center"
        style={{
          backgroundColor: mixColor(
            DEFAULT_PRIMARY,
            rgbToHex(255, 255, 255),
            0.96
          ),
          color: DEFAULT_PRIMARY,
        }}
      >
        Loading...
      </main>
    );
  }

  const primaryColor = portfolio.primaryColor || DEFAULT_PRIMARY;
  const secondaryColor = portfolio.secondaryColor || DEFAULT_SECONDARY;

  const white = rgbToHex(255, 255, 255);
  const black = rgbToHex(0, 0, 0);

  const pageBg = mixColor(primaryColor, white, 0.96);
  const heroAccent = mixColor(secondaryColor, white, 0.28);
  const primarySoft = mixColor(primaryColor, white, 0.86);
  const secondarySoft = mixColor(secondaryColor, white, 0.88);
  const textColor = mixColor(primaryColor, black, 0.35);

  const navGradient = `linear-gradient(135deg, ${alphaColor(
    primaryColor,
    0.96
  )}, ${alphaColor(secondaryColor, 0.92)})`;

  const footerGradient = `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${heroAccent})`;

  const publishedBlogs = portfolio.blogs?.filter((blog) => blog.published) || [];

  function openBlog(blog: Blog) {
    setSelectedBlog(blog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeBlog() {
    setSelectedBlog(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleResumeDownload() {
    if (!portfolio || !portfolio.resumeUrl) return;

    const response = await fetch(portfolio.resumeUrl);
    const blob = await response.blob();

    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = blobUrl;
    link.download = `${portfolio.name.replaceAll(" ", "-")}-Resume.pdf`;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    window.URL.revokeObjectURL(blobUrl);
  }

  return (
    <main
      className="min-h-screen overflow-x-hidden"
      style={{
        backgroundColor: pageBg,
        color: textColor,
      }}
    >
      <Navbar
        portfolio={portfolio}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        navGradient={navGradient}
        pageBg={pageBg}
        onResumeDownload={handleResumeDownload}
      />

      {selectedBlog ? (
        <BlogDetail
          blog={selectedBlog}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          pageBg={pageBg}
          onBack={closeBlog}
        />
      ) : (
        <>
          <section
            id="home"
            className="relative overflow-hidden text-white"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor}, ${heroAccent})`,
            }}
          >
            <div
              className="absolute -right-28 top-20 h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80"
              style={{ backgroundColor: alphaColor(white, 0.1) }}
            />
            <div
              className="absolute -bottom-28 -left-24 h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80"
              style={{ backgroundColor: alphaColor(heroAccent, 0.25) }}
            />

            <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pb-32 lg:pt-40">
              <div className="min-w-0">
                <p className="mb-4 inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur sm:text-xs sm:tracking-[0.25em]">
                  {portfolio.badge}
                </p>

                <h1 className="max-w-3xl break-words text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  {portfolio.name}
                </h1>

                <p className="mt-5 text-lg font-medium text-white sm:text-xl">
                  {portfolio.role}
                </p>

                <div
                  className="mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:mt-6 sm:text-base sm:leading-8 md:text-lg"
                  dangerouslySetInnerHTML={{ __html: portfolio.subtitle }}
                />

                <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:text-base"
                    style={{ color: secondaryColor }}
                  >
                    <MailIcon />
                    Contact Me
                  </a>

                  <button
                    type="button"
                    onClick={handleResumeDownload}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl sm:w-auto sm:text-base"
                  >
                    <DownloadIcon />
                    Download Resume
                  </button>

                  <a
                    href={portfolio.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl sm:w-auto sm:text-base"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur sm:p-6 lg:block">
                <div
                  className="rounded-[1.25rem] bg-white p-5 sm:rounded-[1.5rem] sm:p-6"
                  style={{ color: primaryColor }}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <LogoMark
                        large
                        primaryColor={primaryColor}
                        secondaryColor={secondaryColor}
                        softColor={pageBg}
                      />
                    </div>

                    <div
                      className="h-28 w-28 shrink-0 overflow-hidden rounded-3xl border border-gray-100 shadow-md"
                      style={{ backgroundColor: pageBg }}
                    >
                      <Image
                        src={portfolio.profileImageUrl}
                        alt={portfolio.name}
                        width={112}
                        height={112}
                        className="h-full w-full object-contain p-1"
                        priority
                      />
                    </div>
                  </div>

                  <h2 className="mt-6 text-xl font-bold sm:text-2xl">
                    Food Safety, QA/QC & Production
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                    Focused on safe processing, quality systems, documentation,
                    hygiene, and continuous improvement.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <MiniStat
                      label="Systems"
                      value="HACCP"
                      secondaryColor={secondaryColor}
                      softColor={pageBg}
                    />
                    <MiniStat
                      label="Quality"
                      value="GMP"
                      secondaryColor={secondaryColor}
                      softColor={pageBg}
                    />
                    <MiniStat
                      label="Standard"
                      value="ISO"
                      secondaryColor={secondaryColor}
                      softColor={pageBg}
                    />
                    <MiniStat
                      label="Focus"
                      value="QA/QC"
                      secondaryColor={secondaryColor}
                      softColor={pageBg}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 sm:py-10 md:grid-cols-3 md:gap-6">
            <InfoCard
              icon={<MailIcon />}
              label="Email"
              value={portfolio.email}
              softColor={primarySoft}
              secondaryColor={secondaryColor}
            />
            <InfoCard
              icon={<PhoneIcon />}
              label="Phone"
              value={portfolio.phone}
              softColor={primarySoft}
              secondaryColor={secondaryColor}
            />
            <InfoCard
              icon={<LocationIcon />}
              label="Location"
              value={portfolio.location}
              softColor={primarySoft}
              secondaryColor={secondaryColor}
            />
          </section>

          <section
            id="about"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
          >
            <SectionTitle
              eyebrow="About"
              title="Committed to food safety, quality, and continuous improvement."
              secondaryColor={secondaryColor}
            />

            <div
              className="mt-8 rounded-3xl bg-white p-5 text-base leading-8 text-gray-700 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 sm:text-lg"
              dangerouslySetInnerHTML={{ __html: portfolio.about }}
            />
          </section>

          <section
            id="experience"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
          >
            <SectionTitle
              eyebrow="Experience"
              title="Professional Experience"
              secondaryColor={secondaryColor}
            />

            <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              {portfolio.experiences.map((item, index) => (
                <div
                  key={item.company}
                  className="relative overflow-hidden rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
                >
                  <div
                    className="absolute left-0 top-8 h-10 w-1 rounded-r-full"
                    style={{ backgroundColor: secondaryColor }}
                  />

                  <div className="flex flex-col justify-between gap-3 md:flex-row">
                    <div className="min-w-0">
                      {index === 0 && (
                        <span
                          className="mb-3 inline-flex rounded-full px-3 py-1 text-xs font-bold"
                          style={{
                            backgroundColor: secondarySoft,
                            color: secondaryColor,
                          }}
                        >
                          Current Role
                        </span>
                      )}
                      <h3 className="break-words text-xl font-bold sm:text-2xl">
                        {item.role}
                      </h3>
                      <p
                        className="mt-1 break-words font-medium"
                        style={{ color: secondaryColor }}
                      >
                        {item.company}
                      </p>
                    </div>

                    <div className="shrink-0 text-sm text-gray-500 md:text-right">
                      <p>{item.date}</p>
                      <p>{item.location}</p>
                    </div>
                  </div>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-gray-700 sm:text-base">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section
            id="skills"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
          >
            <SectionTitle
              eyebrow="Skills"
              title="Core Skills"
              secondaryColor={secondaryColor}
            />

            <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
              {portfolio.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white px-4 py-2.5 text-xs font-semibold shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:px-5 sm:py-3 sm:text-sm"
                  style={{ color: secondaryColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section
            id="education"
            className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2"
          >
            <div className="min-w-0">
              <SectionTitle
                eyebrow="Education"
                title="Academic Background"
                secondaryColor={secondaryColor}
              />

              <div className="mt-8 space-y-4">
                {portfolio.education.map((item) => (
                  <Education
                    key={item.id}
                    school={item.school}
                    degree={item.degree}
                    year={item.year}
                    secondaryColor={secondaryColor}
                  />
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <SectionTitle
                eyebrow="Certifications"
                title="Training & Courses"
                secondaryColor={secondaryColor}
              />

              <div className="mt-8 space-y-4">
                {portfolio.certifications.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white p-5 text-sm font-medium leading-7 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-base"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="projects"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
          >
            <SectionTitle
              eyebrow="Projects"
              title="Selected Work"
              secondaryColor={secondaryColor}
            />

            <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
              {portfolio.projects.map((project) => (
                <div
                  key={project.title}
                  className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
                >
                  <h3
                    className="text-lg font-bold sm:text-xl"
                    style={{ color: primaryColor }}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-700 sm:text-base">
                    {project.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="blogs"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
          >
            <SectionTitle
              eyebrow="Blogs"
              title="Latest Articles"
              secondaryColor={secondaryColor}
            />

            {publishedBlogs.length > 0 ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
                {publishedBlogs.map((blog) => (
                  <button
                    key={blog.id}
                    type="button"
                    onClick={() => openBlog(blog)}
                    className="group min-w-0 rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
                  >
                    {blog.category && (
                      <p
                        className="mb-3 break-words text-xs font-bold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.2em]"
                        style={{ color: secondaryColor }}
                      >
                        {blog.category}
                      </p>
                    )}

                    <h3
                      className="break-words text-xl font-bold sm:text-2xl"
                      style={{ color: primaryColor }}
                    >
                      {blog.title}
                    </h3>

                    <div
                      className="mt-4 line-clamp-4 break-words text-sm leading-7 text-gray-700 sm:text-base"
                      dangerouslySetInnerHTML={{ __html: blog.content }}
                    />

                    <span
                      className="mt-5 inline-flex text-sm font-bold transition group-hover:translate-x-1"
                      style={{ color: secondaryColor }}
                    >
                      Read full blog →
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
                <p className="font-semibold text-gray-600">
                  No blogs published yet.
                </p>
              </div>
            )}
          </section>

          <section
            id="contact"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
          >
            <div
              className="rounded-[1.75rem] p-6 text-white shadow-xl sm:rounded-[2rem] sm:p-8 md:p-12"
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
              }}
            >
              <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
                Let’s connect for food safety, QA/QC, and production
                opportunities.
              </h2>

              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:text-base"
                  style={{ color: primaryColor }}
                >
                  <MailIcon />
                  Email
                </a>

                <a
                  href={`tel:${portfolio.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl sm:w-auto sm:text-base"
                >
                  <PhoneIcon />
                  Call Now
                </a>

                <a
                  href={portfolio.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl sm:w-auto sm:text-base"
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      <Footer portfolio={portfolio} footerGradient={footerGradient} />
    </main>
  );
}

function BlogDetail({
  blog,
  primaryColor,
  secondaryColor,
  pageBg,
  onBack,
}: {
  blog: Blog;
  primaryColor: string;
  secondaryColor: string;
  pageBg: string;
  onBack: () => void;
}) {
  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 md:pt-40">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-x-1 hover:shadow-md sm:mb-8"
        style={{ color: primaryColor }}
      >
        ← Back to Portfolio
      </button>

      <article className="overflow-hidden rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-black/5 sm:rounded-[2rem] sm:p-7 md:p-10">
        {blog.category && (
          <p
            className="break-words text-xs font-bold uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.25em]"
            style={{ color: secondaryColor }}
          >
            {blog.category}
          </p>
        )}

        <h1
          className="mt-4 break-words text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          style={{ color: primaryColor }}
        >
          {blog.title}
        </h1>

        <div
          className="mt-6 overflow-hidden rounded-3xl p-4 sm:mt-8 sm:p-6"
          style={{
            backgroundColor: pageBg,
            borderLeft: `5px solid ${secondaryColor}`,
          }}
        >
          <div
            className="prose max-w-none break-words prose-headings:font-bold prose-p:leading-8 prose-img:h-auto prose-img:max-w-full prose-img:rounded-2xl prose-img:shadow-md prose-a:font-semibold"
            style={{
              color: mixColor(primaryColor, rgbToHex(0, 0, 0), 0.45),
            }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>
      </article>
    </section>
  );
}

function Navbar({
  portfolio,
  primaryColor,
  secondaryColor,
  navGradient,
  pageBg,
  onResumeDownload,
}: {
  portfolio: PortfolioData;
  primaryColor: string;
  secondaryColor: string;
  navGradient: string;
  pageBg: string;
  onResumeDownload: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <header
      className="fixed left-0 top-0 z-50 w-full border-b border-white/10 text-white shadow-lg backdrop-blur-md"
      style={{ background: navGradient }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-3"
          onClick={handleClose}
        >
          <LogoMark
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
            softColor={pageBg}
          />

          <div className="min-w-0">
            <p className="truncate text-base font-bold leading-none transition duration-300 sm:text-lg">
              {portfolio.name.split(" ")[0]}
            </p>
            <p className="mt-1 truncate text-xs font-medium text-white/85">
              Food Technologist
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/85 transition duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onResumeDownload}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:shadow-lg"
          >
            <DownloadIcon />
            Resume
          </button>

          <a
            href={portfolio.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            style={{ color: primaryColor }}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className="text-2xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {isOpen && (
        <div
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-white/10 px-4 py-4 sm:px-6 lg:hidden"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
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

            <button
              type="button"
              onClick={() => {
                onResumeDownload();
                handleClose();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-center text-sm font-bold text-white transition duration-300 hover:bg-white/10"
            >
              <DownloadIcon />
              Download Resume
            </button>

            <a
              href={portfolio.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-bold transition duration-300"
              style={{ color: primaryColor }}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer({
  portfolio,
  footerGradient,
}: {
  portfolio: PortfolioData;
  footerGradient: string;
}) {
  return (
    <footer
      className="px-4 py-8 text-center text-sm text-white sm:px-6"
      style={{ background: footerGradient }}
    >
      <p className="font-medium">
        © {new Date().getFullYear()} {portfolio.name}. All rights reserved.
      </p>
    </footer>
  );
}

function InfoCard({
  icon,
  label,
  value,
  softColor,
  secondaryColor,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  softColor: string;
  secondaryColor: string;
}) {
  return (
    <div className="min-w-0 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
      <div
        className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl"
        style={{ backgroundColor: softColor, color: secondaryColor }}
      >
        {icon}
      </div>
      <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </p>
      <p
        className="mt-2 break-words text-sm font-bold sm:text-base"
        style={{ color: secondaryColor }}
      >
        {value}
      </p>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  secondaryColor,
}: {
  eyebrow: string;
  title: string;
  secondaryColor: string;
}) {
  return (
    <div className="min-w-0">
      <p
        className="text-xs font-bold uppercase tracking-[0.22em] sm:text-sm sm:tracking-[0.25em]"
        style={{ color: secondaryColor }}
      >
        {eyebrow}
      </p>

      <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Education({
  school,
  degree,
  year,
  secondaryColor,
}: {
  school: string;
  degree: string;
  year: string;
  secondaryColor: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:gap-4">
        <div className="min-w-0">
          <h3 className="break-words font-bold">{school}</h3>
          <p className="mt-1 text-sm text-gray-600 sm:text-base">{degree}</p>
        </div>

        <p
          className="shrink-0 font-semibold sm:text-right"
          style={{ color: secondaryColor }}
        >
          {year}
        </p>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  secondaryColor,
  softColor,
}: {
  label: string;
  value: string;
  secondaryColor: string;
  softColor: string;
}) {
  return (
    <div className="rounded-2xl p-3 sm:p-4" style={{ backgroundColor: softColor }}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
        {label}
      </p>
      <p className="mt-1 text-sm font-bold sm:text-base" style={{ color: secondaryColor }}>
        {value}
      </p>
    </div>
  );
}

function LogoMark({
  large = false,
  primaryColor = DEFAULT_PRIMARY,
  secondaryColor = DEFAULT_SECONDARY,
  softColor = rgbToHex(248, 250, 247),
}: {
  large?: boolean;
  primaryColor?: string;
  secondaryColor?: string;
  softColor?: string;
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-white shadow-md transition duration-300 group-hover:rotate-3 group-hover:scale-105 ${large ? "h-16 w-16" : "h-11 w-11"
        }`}
      style={{ color: primaryColor }}
    >
      <svg
        width={large ? "44" : "30"}
        height={large ? "44" : "30"}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="2" width="60" height="60" rx="18" fill={softColor} />
        <path
          d="M10 46V18H16L24 31L32 18H38V46H32V28L25 39H23L16 28V46H10Z"
          fill={primaryColor}
        />
        <path
          d="M42 46V18H51C57 18 60 22 60 28C60 34 57 38 51 38H48V46H42ZM48 33H50.5C53.5 33 55 31.3 55 28C55 24.7 53.5 23 50.5 23H48V33Z"
          fill={secondaryColor}
        />
      </svg>
    </div>
  );
}

function MailIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6H20V18H4V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 7L12 13L20 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M8 3L11 8L8.5 10.5C9.8 13.2 11.8 15.2 14.5 16.5L17 14L22 17C21.5 20 19.5 21.5 16.5 21C9.5 19.8 4.2 14.5 3 7.5C2.5 4.5 5 3.5 8 3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21C12 21 19 14.5 19 8.8C19 5 15.9 2 12 2C8.1 2 5 5 5 8.8C5 14.5 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.5C13.4 11.5 14.5 10.4 14.5 9C14.5 7.6 13.4 6.5 12 6.5C10.6 6.5 9.5 7.6 9.5 9C9.5 10.4 10.6 11.5 12 11.5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 8.98H3.74V20H6.94V8.98Z" />
      <path d="M5.34 4C4.31 4 3.5 4.77 3.5 5.76C3.5 6.75 4.31 7.52 5.34 7.52C6.37 7.52 7.18 6.75 7.18 5.76C7.18 4.77 6.37 4 5.34 4Z" />
      <path d="M20.5 13.68C20.5 10.66 18.89 8.7 16.28 8.7C14.86 8.7 13.83 9.48 13.35 10.23H13.3V8.98H10.23V20H13.43V14.55C13.43 13.12 13.7 11.73 15.48 11.73C17.23 11.73 17.25 13.37 17.25 14.64V20H20.45V13.68H20.5Z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 10L12 15L17 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 21H19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}