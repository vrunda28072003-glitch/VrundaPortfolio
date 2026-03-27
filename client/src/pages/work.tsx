import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import communicationCollage from "@assets/IMG-20250730-WA0182_1753946886348.jpg";
import nightShiftPoster from "@assets/poster_1753948710814.jpeg";
import writingImage1 from "@assets/IMG-20250730-WA0181_1753946886344.jpg";
import writingImage2 from "@assets/IMG-20250730-WA0183_1753946886349.jpg";
import writingImage3 from "@assets/IMG-20250730-WA0185_1753946886350.jpg";
import keepItInMindImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.48_efd197d1_1753968750819.jpg";
import surrealHandImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.50_7aac5522_1753968750882.jpg";
import artComfortImage from "@assets/WhatsApp Image 2025-07-31 at 18.58.49_0f453904_1753968750897.jpg";
import tvImage from "@assets/IMG-20250730-WA0183_1753954982723.jpg";
import gooseImage from "@assets/IMG-20250730-WA0184_1753946886350.jpg";
import downloadImage from "@assets/download (1)_1753971201225.jpeg";
import eyeImage from "@assets/eye.jpeg";
import keralaImage from "@assets/kerala.jpeg";
import mySpotImage from "@assets/my-spot.jpeg";
import mistakeImage from "@assets/mistake.jpeg";
import fishImage from "@assets/fish.jpeg";
import streetLightImage from "@assets/street-light.jpeg";
import tajMahalImage from "@assets/taj-mahal.jpeg";
import phoneImage from "@assets/phone.jpeg";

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

// 9 images for each face's 3x3 mosaic (reused across faces with different arrangements)
// All available images for cube faces
const allImages = [
  nightShiftPoster,   // 0
  writingImage1,      // 1
  writingImage2,      // 2
  writingImage3,      // 3
  keepItInMindImage,  // 4
  surrealHandImage,   // 5
  artComfortImage,    // 6
  tvImage,            // 7
  gooseImage,         // 8
  communicationCollage, // 9
  downloadImage,      // 10
  eyeImage,           // 11
  keralaImage,        // 12
  mySpotImage,        // 13
  mistakeImage,       // 14
  fishImage,          // 15
  streetLightImage,   // 16
  tajMahalImage,      // 17
  phoneImage,         // 18
];

// 6 faces x 9 blocks = 54, using 19 unique images with minimal repetition
const faceImages = [
  [allImages[11], allImages[12], allImages[0], allImages[13], allImages[14], allImages[1], allImages[15], allImages[16], allImages[17]],
  [allImages[18], allImages[2], allImages[11], allImages[3], allImages[15], allImages[7], allImages[12], allImages[4], allImages[14]],
  [allImages[5], allImages[17], allImages[8], allImages[16], allImages[6], allImages[13], allImages[9], allImages[18], allImages[3]],
  [allImages[14], allImages[0], allImages[12], allImages[11], allImages[10], allImages[16], allImages[1], allImages[17], allImages[15]],
  [allImages[7], allImages[13], allImages[6], allImages[18], allImages[2], allImages[5], allImages[8], allImages[11], allImages[9]],
  [allImages[16], allImages[4], allImages[18], allImages[17], allImages[12], allImages[0], allImages[14], allImages[3], allImages[10]],
];

// ── 3D Rubik's Cube ─────────────────────────────────────────────────────────

function CubeFace({ images }: { images: string[] }) {
  return (
    <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-[2px] bg-black/40 p-[2px] rounded-sm">
      {images.map((img, i) => (
        <div key={i} className="overflow-hidden rounded-[1px]">
          <img
            src={img}
            alt=""
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}

function RubiksCube({ paused }: { paused: boolean }) {
  const [rotation, setRotation] = useState({ x: -25, y: 45 });

  useEffect(() => {
    if (paused) return;
    let frame: number;
    let angle = 45;
    const animate = () => {
      angle += 0.3;
      setRotation({
        x: -25 + Math.sin(angle * 0.01) * 10,
        y: angle,
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  const size = "clamp(160px, 28vw, 240px)";

  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size,
        perspective: "800px",
      }}
    >
      <div
        className="w-full h-full relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0"
          style={{
            transform: `translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[0]} />
        </div>
        {/* Back */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateY(180deg) translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[1]} />
        </div>
        {/* Right */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateY(90deg) translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[2]} />
        </div>
        {/* Left */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateY(-90deg) translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[3]} />
        </div>
        {/* Top */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateX(90deg) translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[4]} />
        </div>
        {/* Bottom */}
        <div
          className="absolute inset-0"
          style={{
            transform: `rotateX(-90deg) translateZ(calc(${size} / 2))`,
            backfaceVisibility: "hidden",
          }}
        >
          <CubeFace images={faceImages[5]} />
        </div>
      </div>
    </div>
  );
}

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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [cubeOpened, setCubeOpened] = useState(false);

  return (
    <div className="min-h-screen bg-black">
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

      <AnimatePresence mode="wait">
        {activeIndex === null ? (
          /* ══ UNIVERSE VIEW ══════════════════════════════════════════ */
          <motion.section
            key="universe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative min-h-screen overflow-hidden"
          >
            {/* Starfield background */}
            <div className="absolute inset-0 bg-black">
              <div className="stars-layer-1" />
              <div className="stars-layer-2" />
              <div className="stars-layer-3" />
              <div
                className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.08]"
                style={{
                  background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
                  filter: "blur(60px)",
                }}
              />
              <div
                className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-[0.06]"
                style={{
                  background: "radial-gradient(circle, #ec4899 0%, transparent 70%)",
                  filter: "blur(50px)",
                }}
              />
            </div>

            <div className="relative z-10 px-4 sm:px-6 lg:px-8 flex flex-col min-h-screen">

              <AnimatePresence mode="wait">
                {!cubeOpened ? (
                  /* ── PRE-CLICK: Title + tagline flanking cube ──────── */
                  <motion.div
                    key="pre-click"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 flex flex-col"
                  >
                    {/* WORK + byline */}
                    <div className="text-center pt-24 sm:pt-28 mb-auto">
                      <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold tracking-wider text-white mb-4"
                      >
                        WORK
                      </motion.h1>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="font-mono text-xs sm:text-sm font-extrabold text-gray-400 tracking-wide max-w-2xl mx-auto"
                      >
                        A collection of my professional and personal work spanning
                        scriptwriting, copywriting, storytelling, and creative strategy
                        across various media and platforms.
                      </motion.p>
                    </div>

                    {/* Desktop: LEFT TEXT — CUBE — RIGHT TEXT */}
                    <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-0 my-auto max-w-6xl mx-auto w-full">
                      {/* Left text — right-aligned */}
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex justify-end pr-10 lg:pr-16"
                      >
                        <p
                          className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-[1.2] text-right"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          <span className="text-white">Look inside</span>
                          <br />
                          <span className="italic text-gray-500">the box</span>
                        </p>
                      </motion.div>

                      {/* Cube — exact center */}
                      <motion.div
                        className="cursor-pointer relative flex-shrink-0"
                        onClick={() => setCubeOpened(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <RubiksCube paused={false} />
                        <motion.div
                          className="absolute -inset-5 rounded-xl border border-white/15"
                          animate={{ opacity: [0.2, 0.5, 0.2] }}
                          transition={{ duration: 2.5, repeat: Infinity }}
                        />
                      </motion.div>

                      {/* Right text — left-aligned */}
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex justify-start pl-10 lg:pl-16"
                      >
                        <p
                          className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-[1.2] text-left"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          <span className="italic text-gray-500">to watch me</span>
                          <br />
                          <span className="text-white">think outside</span>
                          <br />
                          <span className="italic text-gray-500">the box.</span>
                        </p>
                      </motion.div>
                    </div>

                    {/* Mobile: stacked */}
                    <div className="md:hidden flex flex-col items-center gap-8 my-auto">
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-2xl sm:text-3xl font-bold leading-tight text-center"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        <span className="text-white">Look inside</span>{" "}
                        <span className="italic text-gray-500">the box</span>
                      </motion.p>

                      <motion.div
                        className="cursor-pointer relative"
                        onClick={() => setCubeOpened(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <RubiksCube paused={false} />
                        <motion.div
                          className="absolute -inset-5 rounded-xl border border-white/15"
                          animate={{ opacity: [0.2, 0.5, 0.2] }}
                          transition={{ duration: 2.5, repeat: Infinity }}
                        />
                      </motion.div>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-2xl sm:text-3xl font-bold leading-tight text-center"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        <span className="italic text-gray-500">to watch me think</span>
                        <br />
                        <span className="text-white">outside the box.</span>
                      </motion.p>
                    </div>

                    {/* CLICK THE CUBE — always visible */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="text-center pb-10 mt-auto"
                    >
                      <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.3em] text-white/60 animate-pulse">
                        CLICK THE CUBE
                      </span>
                    </motion.div>
                  </motion.div>
                ) : (
                  /* ── POST-CLICK: Planet bubbles take over ──────────── */
                  <motion.div
                    key="post-click"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-40"
                  >
                    {/* Desktop planets */}
                    <div className="hidden md:block h-full">
                      {workCategories.map((category, index) => {
                        const positions = [
                          { top: "8%", left: "10%" },
                          { top: "6%", left: "44%" },
                          { top: "10%", left: "78%" },
                          { top: "36%", left: "4%" },
                          { top: "40%", left: "38%" },
                          { top: "34%", left: "72%" },
                          { top: "66%", left: "12%" },
                          { top: "64%", left: "48%" },
                          { top: "68%", left: "80%" },
                        ];
                        const sizes = [120, 110, 115, 125, 130, 108, 118, 112, 122];
                        const planetColors = [
                          "radial-gradient(circle at 35% 35%, #e8e8e8, #b0b0b0 40%, #787878 80%, #505050)",
                          "radial-gradient(circle at 35% 35%, #f0e6d4, #d4b896 40%, #a08060 80%, #6b5040)",
                          "radial-gradient(circle at 35% 35%, #d4e8f0, #96b8d4 40%, #6090a0 80%, #405060)",
                          "radial-gradient(circle at 35% 35%, #f0f0e6, #d4d4b8 40%, #a0a080 80%, #606050)",
                          "radial-gradient(circle at 35% 35%, #e8d4e8, #b896b8 40%, #806080 80%, #504050)",
                          "radial-gradient(circle at 35% 35%, #d4f0e6, #96d4b8 40%, #60a080 80%, #405060)",
                          "radial-gradient(circle at 35% 35%, #f0e0d0, #d4a878 40%, #a07850 80%, #604830)",
                          "radial-gradient(circle at 35% 35%, #e0e0f0, #a8a8d4 40%, #7878a0 80%, #484860)",
                          "radial-gradient(circle at 35% 35%, #f0f0f0, #c8c8c8 40%, #909090 80%, #585858)",
                        ];
                        const pos = positions[index];
                        const delays = [0, 0.1, 0.2, 0.15, 0.3, 0.25, 0.35, 0.45, 0.4];

                        return (
                          <motion.button
                            key={category.title}
                            onClick={() => setActiveIndex(index)}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.7,
                              delay: delays[index],
                              type: "spring",
                              stiffness: 150,
                            }}
                            className="bubble-float absolute z-50 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 hover:brightness-125 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]"
                            style={{
                              ...pos,
                              width: `${sizes[index]}px`,
                              height: `${sizes[index]}px`,
                              background: planetColors[index],
                              boxShadow: "inset -8px -8px 20px rgba(0,0,0,0.4), 0 0 15px rgba(255,255,255,0.08)",
                              animationDelay: `${delays[index]}s`,
                            }}
                          >
                            <span className="font-mono text-[10px] lg:text-[11px] font-extrabold tracking-wider text-center leading-tight px-3 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                              {category.title}
                            </span>
                          </motion.button>
                        );
                      })}

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="absolute bottom-6 left-0 right-0 text-center z-50"
                      >
                        <span className="font-mono text-xs font-bold tracking-[0.3em] text-gray-500">
                          SELECT A PLANET TO EXPLORE
                        </span>
                      </motion.div>
                    </div>

                    {/* Mobile planets */}
                    <div className="md:hidden h-full">
                      {workCategories.map((category, index) => {
                        const mobilePositions = [
                          { top: "8%", left: "8%" },
                          { top: "7%", left: "56%" },
                          { top: "24%", left: "30%" },
                          { top: "38%", left: "4%" },
                          { top: "37%", left: "58%" },
                          { top: "52%", left: "28%" },
                          { top: "64%", left: "4%" },
                          { top: "63%", left: "56%" },
                          { top: "80%", left: "30%" },
                        ];
                        const sizes = [78, 72, 75, 80, 70, 76, 74, 72, 78];
                        const planetColors = [
                          "radial-gradient(circle at 35% 35%, #e8e8e8, #b0b0b0 40%, #787878 80%, #505050)",
                          "radial-gradient(circle at 35% 35%, #f0e6d4, #d4b896 40%, #a08060 80%, #6b5040)",
                          "radial-gradient(circle at 35% 35%, #d4e8f0, #96b8d4 40%, #6090a0 80%, #405060)",
                          "radial-gradient(circle at 35% 35%, #f0f0e6, #d4d4b8 40%, #a0a080 80%, #606050)",
                          "radial-gradient(circle at 35% 35%, #e8d4e8, #b896b8 40%, #806080 80%, #504050)",
                          "radial-gradient(circle at 35% 35%, #d4f0e6, #96d4b8 40%, #60a080 80%, #405060)",
                          "radial-gradient(circle at 35% 35%, #f0e0d0, #d4a878 40%, #a07850 80%, #604830)",
                          "radial-gradient(circle at 35% 35%, #e0e0f0, #a8a8d4 40%, #7878a0 80%, #484860)",
                          "radial-gradient(circle at 35% 35%, #f0f0f0, #c8c8c8 40%, #909090 80%, #585858)",
                        ];
                        const pos = mobilePositions[index];
                        const delays = [0, 0.08, 0.16, 0.12, 0.24, 0.2, 0.28, 0.36, 0.32];

                        return (
                          <motion.button
                            key={category.title}
                            onClick={() => setActiveIndex(index)}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.6,
                              delay: delays[index],
                              type: "spring",
                              stiffness: 150,
                            }}
                            className="bubble-float absolute z-50 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 hover:brightness-125"
                            style={{
                              ...pos,
                              width: `${sizes[index]}px`,
                              height: `${sizes[index]}px`,
                              background: planetColors[index],
                              boxShadow: "inset -6px -6px 15px rgba(0,0,0,0.4), 0 0 10px rgba(255,255,255,0.06)",
                              animationDelay: `${delays[index]}s`,
                            }}
                          >
                            <span className="font-mono text-[7px] sm:text-[8px] font-extrabold tracking-wider text-center leading-tight px-1.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                              {category.title}
                            </span>
                          </motion.button>
                        );
                      })}

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="absolute bottom-5 left-0 right-0 text-center z-50"
                      >
                        <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-gray-500">
                          SELECT A PLANET TO EXPLORE
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        ) : (
          /* ══ DETAIL VIEW ═══════════════════════════════════════════ */
          <motion.section
            key={`detail-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-white pt-20 sm:pt-24"
          >
            {/* Back button */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <button
                onClick={() => setActiveIndex(null)}
                className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-bold tracking-wider text-black hover:text-neutral-500 transition-colors duration-300"
              >
                <svg
                  className="w-4 h-4"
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
                BACK TO UNIVERSE
              </button>
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {/* Category header */}
                <div className="text-center mb-10 sm:mb-14">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-300 block mb-2">
                    {workCategories[activeIndex].tag}
                  </span>
                  <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl tracking-wider font-bold text-black mb-4">
                    {workCategories[activeIndex].title}
                  </h2>
                  <div className="w-10 h-px bg-black mx-auto mb-6" />
                  <p className="font-mono text-xs sm:text-sm leading-relaxed text-neutral-500 max-w-2xl mx-auto">
                    {workCategories[activeIndex].description}
                  </p>
                </div>

                {/* Projects */}
                <div className="flex justify-center">
                  {workCategories[activeIndex].projects.every(
                    (p) => p.type === "video"
                  ) ? (
                    workCategories[activeIndex].projects.length === 1 ? (
                      <div className="max-w-lg w-full">
                        <VideoCard
                          project={workCategories[activeIndex].projects[0]}
                        />
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                        {workCategories[activeIndex].projects.map(
                          (project, i) => (
                            <VideoCard key={i} project={project} />
                          )
                        )}
                      </div>
                    )
                  ) : workCategories[activeIndex].projects.every(
                      (p) => p.type === "article"
                    ) ? (
                    <div className="space-y-3 max-w-2xl w-full">
                      {workCategories[activeIndex].projects.map(
                        (project, i) => (
                          <ArticleCard key={i} project={project} />
                        )
                      )}
                    </div>
                  ) : workCategories[activeIndex].projects.length === 1 ? (
                    <div className="max-w-md w-full">
                      <DriveCard
                        project={workCategories[activeIndex].projects[0]}
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                      {workCategories[activeIndex].projects.map(
                        (project, i) => (
                          <DriveCard key={i} project={project} />
                        )
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Starfield + bubble animations */}
      <style>{`
        .stars-layer-1, .stars-layer-2, .stars-layer-3 {
          position: absolute;
          inset: 0;
          background-repeat: repeat;
        }
        .stars-layer-1 {
          background-image:
            radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.8) 50%, transparent 50%),
            radial-gradient(1px 1px at 30% 65%, rgba(255,255,255,0.6) 50%, transparent 50%),
            radial-gradient(1px 1px at 50% 10%, rgba(255,255,255,0.7) 50%, transparent 50%),
            radial-gradient(1px 1px at 70% 40%, rgba(255,255,255,0.5) 50%, transparent 50%),
            radial-gradient(1px 1px at 90% 80%, rgba(255,255,255,0.6) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 15% 85%, rgba(255,255,255,0.9) 50%, transparent 50%),
            radial-gradient(1px 1px at 55% 55%, rgba(255,255,255,0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 80% 15%, rgba(255,255,255,0.7) 50%, transparent 50%);
          background-size: 200px 200px;
          animation: twinkle1 4s ease-in-out infinite alternate;
        }
        .stars-layer-2 {
          background-image:
            radial-gradient(1px 1px at 25% 35%, rgba(255,255,255,0.5) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 45% 75%, rgba(255,255,255,0.8) 50%, transparent 50%),
            radial-gradient(1px 1px at 65% 25%, rgba(255,255,255,0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 85% 60%, rgba(255,255,255,0.6) 50%, transparent 50%),
            radial-gradient(1px 1px at 5% 50%, rgba(255,255,255,0.7) 50%, transparent 50%),
            radial-gradient(1px 1px at 40% 90%, rgba(255,255,255,0.5) 50%, transparent 50%);
          background-size: 300px 300px;
          animation: twinkle2 6s ease-in-out infinite alternate;
        }
        .stars-layer-3 {
          background-image:
            radial-gradient(2px 2px at 20% 50%, rgba(255,255,255,1) 50%, transparent 50%),
            radial-gradient(2px 2px at 60% 30%, rgba(255,255,255,0.9) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 75% 70%, rgba(255,255,255,0.8) 50%, transparent 50%);
          background-size: 400px 400px;
          animation: twinkle3 8s ease-in-out infinite alternate;
        }
        @keyframes twinkle1 {
          0% { opacity: 0.6; }
          100% { opacity: 1; }
        }
        @keyframes twinkle2 {
          0% { opacity: 0.8; }
          100% { opacity: 0.4; }
        }
        @keyframes twinkle3 {
          0% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        .bubble-float {
          animation: bubbleFloat 6s ease-in-out infinite;
        }
        .bubble-float:nth-child(2) { animation-duration: 7s; }
        .bubble-float:nth-child(3) { animation-duration: 5.5s; }
        .bubble-float:nth-child(4) { animation-duration: 8s; }
        .bubble-float:nth-child(5) { animation-duration: 6.5s; }
        .bubble-float:nth-child(6) { animation-duration: 7.5s; }
        .bubble-float:nth-child(7) { animation-duration: 5s; }
        .bubble-float:nth-child(8) { animation-duration: 6.8s; }
        .bubble-float:nth-child(9) { animation-duration: 7.2s; }
        @keyframes bubbleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}
