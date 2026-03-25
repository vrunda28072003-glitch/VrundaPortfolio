import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import communicationCollage from "@assets/IMG-20250730-WA0182_1753946886348.jpg";
import nightShiftPoster from "@assets/poster_1753948710814.jpeg";
import writingImage1 from "@assets/IMG-20250730-WA0181_1753946886344.jpg";
import writingImage2 from "@assets/IMG-20250730-WA0183_1753946886349.jpg";
import writingImage3 from "@assets/IMG-20250730-WA0185_1753946886350.jpg";
import keepItInMindImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.48_efd197d1_1753968750819.jpg";
import surrealHandImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.50_7aac5522_1753968750882.jpg";
import artComfortImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.49_0f453904_1753968750897.jpg";

// ── Static data ──────────────────────────────────────────────────────────────

interface Project {
  title: string;
  type: "video" | "article" | "folder" | "document";
  thumbnail?: string;
  videoUrl?: string;
  articleUrl?: string;
  driveUrl?: string;
  publication?: string;
}

interface WorkCategory {
  title: string;
  tag: string;
  description: string;
  projects: Project[];
}

const workCategories: WorkCategory[] = [
  {
    title: "SHORT FILM",
    tag: "01",
    description:
      '"The Night Shift" was a group collaboration for a college project. I wrote the script and co-directed the film with my peers. Neo-noir was the allotted genre and we hoped to do justice to it.',
    projects: [
      {
        title: "The Night Shift",
        videoUrl: "https://youtu.be/mfqwNWA2X1A?si=oLHD2mGSp8sm07i7",
        thumbnail: nightShiftPoster,
        type: "video",
      },
    ],
  },
  {
    title: "YOUTUBE SCRIPTS",
    tag: "02",
    description:
      "During my tenure as a Copywriting Trainee at Schbang, I had the opportunity to work on various projects, including creating content for Kotak 811. I was responsible for writing scripts for several of their campaigns.",
    projects: [
      {
        title: "Kotak 811 — Script 1",
        videoUrl: "https://youtu.be/CY3zOtCc7ls?si=HBOcuirosm20prg2",
        thumbnail: "https://img.youtube.com/vi/CY3zOtCc7ls/maxresdefault.jpg",
        type: "video",
      },
      {
        title: "Kotak 811 — Script 2",
        videoUrl: "https://youtu.be/t-p6X6FNwQQ?si=Arf1OLr3OywQRdzD",
        thumbnail: "https://img.youtube.com/vi/t-p6X6FNwQQ/maxresdefault.jpg",
        type: "video",
      },
      {
        title: "Kotak 811 — Script 3",
        videoUrl: "https://youtu.be/wvrjm0n_j7w?si=3NBuDPSelghjXWkr",
        thumbnail: "https://img.youtube.com/vi/wvrjm0n_j7w/maxresdefault.jpg",
        type: "video",
      },
    ],
  },
  {
    title: "STORIES",
    tag: "03",
    description:
      "Hum mein kayi kahaniya chhipi hai. Kuch humara hissa hai aur kuch ka hum banna chahte hai. In kahaniyo ke bal, maine bhi likhi hai kuch.",
    projects: [
      {
        title: "Stories Collection",
        driveUrl:
          "https://drive.google.com/drive/folders/1OpjFq_AV2F10rdPImYyaqbcYiLoVq-H_?usp=sharing",
        type: "folder",
        thumbnail: writingImage1,
      },
    ],
  },
  {
    title: "SCRIPTWRITING",
    tag: "04",
    description:
      "Visual storytelling through scripts for various media formats and digital content.",
    projects: [
      {
        title: "AD Script for Macbook Pro",
        driveUrl:
          "https://drive.google.com/file/d/1sYMvXaoEqE-MfPKjkmuI9TrzFvfXoTYm/view?usp=sharing",
        type: "document",
        thumbnail: writingImage2,
      },
    ],
  },
  {
    title: "POETRY",
    tag: "05",
    description:
      "This is where it all began for me. My truest reflection often mirrors my writings, and I hope it resonates with you.",
    projects: [
      {
        title: "Poetry Collection",
        driveUrl:
          "https://drive.google.com/drive/folders/1iRsRhuj5e1mBbyI1OVWLuYAtqAaRL5K7?usp=sharing",
        type: "folder",
        thumbnail: writingImage3,
      },
    ],
  },
  {
    title: "PRESS RELEASES",
    tag: "06",
    description:
      "During my writing internship at ARtmeTech, I had the privilege to write two press releases for their esteemed company along with other projects.",
    projects: [
      {
        title: "AR Advertising: A Bold Bet for Brand Success",
        articleUrl:
          "https://archive.adgully.com/ar-advertising-a-bold-bet-for-brand-success-nirvi-jain-133036.html",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/AdGully_Logo.png/1200px-AdGully_Logo.png",
        type: "article",
        publication: "AdGully",
      },
      {
        title:
          "Harnessing the Power of AI: Transforming Marketing Efforts for Success",
        articleUrl:
          "https://timesofindia.indiatimes.com/blogs/voices/harnessing-the-power-of-ai-transforming-marketing-efforts-for-success/?source=app&frmapp=yes",
        thumbnail:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/The_Times_of_India.svg/1200px-The_Times_of_India.svg.png",
        type: "article",
        publication: "Times of India",
      },
    ],
  },
  {
    title: "BLOGS",
    tag: "07",
    description:
      "A collection of blogs, articles and written content showcasing various topics and writing styles.",
    projects: [
      {
        title: "Article Collection",
        driveUrl:
          "https://drive.google.com/drive/folders/10Ydad-dmWgJkoMtVFEeTuIIQCSXR-j9k?usp=sharing",
        type: "folder",
        thumbnail: keepItInMindImage,
      },
    ],
  },
  {
    title: "MAGAZINE",
    tag: "08",
    description:
      "I designed this magazine on InDesign for a third-year college project.",
    projects: [
      {
        title: "College Magazine Project",
        driveUrl:
          "https://drive.google.com/drive/folders/1ONICeV1TFp4BXx4cuE4AdXdUaIK6C6QZ?usp=drive_link",
        type: "folder",
        thumbnail: surrealHandImage,
      },
    ],
  },
  {
    title: "RADIO",
    tag: "09",
    description:
      "We made a 15-min radio project in the third-year of our college. I conceptualized the idea, wrote the script and co-hosted the show.",
    projects: [
      {
        title: "College Radio Show",
        driveUrl:
          "https://drive.google.com/drive/folders/1K96qYOtl0uJz-zt5EM36Ix-KpJ0vPpdg?usp=sharing",
        type: "folder",
        thumbnail: artComfortImage,
      },
    ],
  },
];

// ── Sub-components ───────────────────────────────────────────────────────────

function VideoCard({ project }: { project: Project }) {
  return (
    <a
      href={project.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <div className="relative overflow-hidden">
        <img
          src={project.thumbnail || ""}
          alt={project.title}
          className="w-full aspect-video object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
          <div className="w-14 h-14 border-2 border-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500">
            <svg
              className="w-5 h-5 text-white ml-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 font-mono text-[11px] tracking-wider text-neutral-400 group-hover:text-black transition-colors duration-300">
        {project.title}
      </div>
    </a>
  );
}

function DriveCard({ project }: { project: Project }) {
  const isDocument = project.type === "document";
  return (
    <a
      href={project.driveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <div className="relative overflow-hidden">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full aspect-[4/3] object-cover transition-all duration-700"
          />
        ) : (
          <div className="w-full aspect-[4/3] bg-neutral-100 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-neutral-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d={
                  isDocument
                    ? "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    : "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                }
              />
            </svg>
          </div>
        )}
        {/* Overlay with open-link icon */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end p-4">
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white uppercase">
              {isDocument ? "Open Document" : "Open Folder"}
            </span>
            <svg
              className="w-3.5 h-3.5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-3 font-mono text-[11px] tracking-wider text-neutral-400 group-hover:text-black transition-colors duration-300">
        {project.title}
      </div>
    </a>
  );
}

function ArticleCard({ project }: { project: Project }) {
  return (
    <a
      href={project.articleUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-5 p-5 border border-neutral-200 group hover:border-black transition-all duration-500"
    >
      {project.thumbnail && (
        <div className="flex-shrink-0 w-20 h-12 flex items-center justify-center">
          <img
            src={project.thumbnail}
            alt={project.publication || ""}
            className="max-w-full max-h-full object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-500"
          />
        </div>
      )}
      <div className="flex-grow min-w-0">
        <div className="font-mono text-xs leading-relaxed text-neutral-600 group-hover:text-black transition-colors duration-300 line-clamp-2">
          {project.title}
        </div>
        {project.publication && (
          <div className="font-mono text-[10px] tracking-wider text-neutral-400 mt-1 uppercase">
            {project.publication}
          </div>
        )}
      </div>
      <svg
        className="w-4 h-4 text-neutral-300 group-hover:text-black flex-shrink-0 -translate-x-1 group-hover:translate-x-0 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>
    </a>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = workCategories[activeIndex];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 md:py-4">
            <Link href="/">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wider cursor-pointer text-white hover:text-gray-300 transition-colors">
                VRUNDA MUNDHRA
              </span>
            </Link>
            <div className="flex space-x-4 sm:space-x-6 md:space-x-8">
              <Link href="/">
                <span className="font-mono text-xs sm:text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">
                  HOME
                </span>
              </Link>
              <Link href="/work">
                <span className="font-mono text-xs sm:text-sm text-white font-bold cursor-pointer">
                  WORK
                </span>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero + Title */}
      <section className="pt-24 sm:pt-28 md:pt-36 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url(${communicationCollage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <h1 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider text-black mb-4 text-center">
              WORK
            </h1>
            <p className="font-mono text-xs sm:text-sm font-extrabold text-neutral-600 tracking-wide mb-3 text-center max-w-2xl mx-auto">
              A collection of my professional and personal work spanning scriptwriting, copywriting, storytelling, and creative strategy across various media and platforms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-3 gap-3 sm:gap-4"
          >
            {workCategories.map((category, index) => (
              <button
                key={category.title}
                onClick={() => setActiveIndex(index)}
                className={`font-mono text-xs sm:text-sm md:text-base font-bold tracking-wider px-3 sm:px-5 py-4 sm:py-5 border-2 transition-all duration-300 text-center ${
                  activeIndex === index
                    ? "border-black bg-black text-white"
                    : "border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                {category.title}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Content Area */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              {/* Category header */}
              <div className="text-center mb-8 sm:mb-10">
                <div className="flex items-baseline justify-center gap-4 mb-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-300">
                    {active.tag}
                  </span>
                  <h2 className="font-mono text-lg sm:text-xl tracking-[0.15em] font-bold text-black">
                    {active.title}
                  </h2>
                </div>

                <p className="font-mono text-xs sm:text-sm leading-relaxed text-neutral-500 max-w-2xl mx-auto">
                  {active.description}
                </p>
              </div>

              {/* Projects grid */}
              <div className="flex justify-center">
                {active.projects.every((p) => p.type === "video") ? (
                  // Video layout
                  active.projects.length === 1 ? (
                    <div className="max-w-lg w-full">
                      <VideoCard project={active.projects[0]} />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                      {active.projects.map((project, i) => (
                        <VideoCard key={i} project={project} />
                      ))}
                    </div>
                  )
                ) : active.projects.every((p) => p.type === "article") ? (
                  // Articles layout
                  <div className="space-y-3 max-w-2xl w-full">
                    {active.projects.map((project, i) => (
                      <ArticleCard key={i} project={project} />
                    ))}
                  </div>
                ) : (
                  // Drive folders / documents
                  active.projects.length === 1 ? (
                    <div className="max-w-md w-full">
                      <DriveCard project={active.projects[0]} />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                      {active.projects.map((project, i) => (
                        <DriveCard key={i} project={project} />
                      ))}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Footer line */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="border-t border-neutral-200 pt-6 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-300">
            {activeIndex + 1} / {workCategories.length}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev > 0 ? prev - 1 : workCategories.length - 1
                )
              }
              className="w-8 h-8 border border-neutral-200 hover:border-black flex items-center justify-center transition-colors duration-300"
              aria-label="Previous category"
            >
              <svg
                className="w-3 h-3 text-neutral-400 hover:text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev < workCategories.length - 1 ? prev + 1 : 0
                )
              }
              className="w-8 h-8 border border-neutral-200 hover:border-black flex items-center justify-center transition-colors duration-300"
              aria-label="Next category"
            >
              <svg
                className="w-3 h-3 text-neutral-400 hover:text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Hide scrollbar on tab bar */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
