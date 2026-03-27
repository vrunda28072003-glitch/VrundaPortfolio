import { motion } from "framer-motion";
import profilePhoto from "@assets/WhatsApp Image 2025-06-20 at 13.14.29_35d03867_1753950571946.jpg";
import eyesPattern from "@assets/IMG-20250730-WA0185_1753946886350.jpg";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function MinimalAbout() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* ── Block 1: Opening Statement (White) ──────────────────────── */}
      <div className="bg-white py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span
              className="block text-xs sm:text-sm tracking-[0.3em] text-neutral-400 mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              ABOUT ME
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              If I can't write what I feel,
              <br />
              I can't{" "}
              <span className="text-red-600 italic">feel what I write.</span>
            </h2>
            <div className="w-12 h-px bg-black mx-auto" />
          </motion.div>
        </div>
      </div>

      {/* ── Block 2: Newspaper Clipping ────────────────────────────── */}
      <div className="bg-neutral-100 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
            style={{
              background: "linear-gradient(170deg, #f8f4eb 0%, #f0e8d8 40%, #e8dcc8 100%)",
              boxShadow: "6px 8px 25px rgba(0,0,0,0.15), -2px -1px 10px rgba(0,0,0,0.05), inset 0 0 40px rgba(0,0,0,0.03)",
              transform: "rotate(0deg)",
            }}
          >
            {/* Paper grain */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='1' height='1' fill='%23000' fill-opacity='0.3'/%3E%3C/svg%3E")`,
                backgroundSize: "3px 3px",
              }}
            />
            {/* Yellowed age spots */}
            <div className="absolute top-[5%] right-[8%] w-24 h-24 rounded-full opacity-[0.05]" style={{ background: "radial-gradient(circle, #8B6914, transparent 70%)", filter: "blur(10px)" }} />
            <div className="absolute bottom-[10%] left-[5%] w-16 h-16 rounded-full opacity-[0.04]" style={{ background: "radial-gradient(circle, #6B4423, transparent 70%)", filter: "blur(8px)" }} />
            {/* Torn/rough top edge */}
            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(139,109,66,0.15) 10%, rgba(139,109,66,0.25) 30%, rgba(139,109,66,0.1) 50%, rgba(139,109,66,0.2) 70%, rgba(139,109,66,0.15) 90%, transparent 100%)" }} />

            <div className="relative p-6 sm:p-10 lg:p-12">
              {/* Newspaper masthead */}
              <div className="text-center border-b-2 border-[#2a1f14] pb-4 mb-1">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="flex-1 h-px bg-[#2a1f14]" />
                  <span
                    className="text-[8px] sm:text-[9px] tracking-[0.4em] text-[#6b5a48] uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    Est. 2001 &bull; Mumbai, India
                  </span>
                  <div className="flex-1 h-px bg-[#2a1f14]" />
                </div>
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a1008] tracking-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  The Vrunda Chronicle
                </h3>
                <div className="flex items-center justify-center gap-4 mt-2">
                  <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-[#8a7a62]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    VOL. XXIII
                  </span>
                  <span className="text-[8px] text-[#8a7a62]">&bull;</span>
                  <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-[#8a7a62]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    SPECIAL EDITION
                  </span>
                </div>
              </div>
              <div className="h-px bg-[#2a1f14]/60 mb-6" />

              {/* Headline */}
              <h4
                className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1a1008] leading-tight mb-4 text-center"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Mass Media Graduate Crafts Narratives
                <br />
                <span className="italic">That Resonate Across Platforms</span>
              </h4>

              {/* Byline */}
              <div className="text-center mb-6">
                <span
                  className="text-[9px] sm:text-[10px] tracking-[0.2em] text-[#8a7a62] uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  By Our Special Correspondent
                </span>
              </div>

              {/* Two-column article with photo */}
              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-0">
                {/* Left column */}
                <div className="pr-0 md:pr-5">
                  <p
                    className="text-xs sm:text-sm text-[#2a2018] leading-relaxed mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    <span className="text-3xl sm:text-4xl font-bold float-left mr-2 mt-0.5 leading-[0.8]" style={{ fontFamily: "'Playfair Display', serif" }}>A</span>
                    s a Mass Media graduate with a deep passion for storytelling, Vrunda Mundhra
                    specializes in creating engaging content that connects with diverse
                    audiences. Her expertise spans writing, digital media, and strategic
                    communication, allowing her to craft narratives that resonate across
                    multiple platforms.
                  </p>
                  <p
                    className="text-xs sm:text-sm text-[#2a2018] leading-relaxed mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    "I focus on delivering authentic stories that drive engagement and
                    foster lasting connections," she remarked during a recent interview.
                  </p>
                  <p
                    className="text-xs sm:text-sm text-[#2a2018] leading-relaxed"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Having honed her craft at Schbang as a Copywriting Trainee and at
                    ARtmeTech as a Writing Intern, Vrunda has contributed to campaigns
                    for leading brands and authored press releases featured in publications
                    such as AdGully and The Times of India.
                  </p>
                </div>

                {/* Vertical divider */}
                <div className="hidden md:block w-px bg-[#c4a882]/40 mx-2" />

                {/* Right column with photo */}
                <div className="pl-0 md:pl-5 mt-5 md:mt-0">
                  {/* Photo */}
                  <div className="mb-4">
                    <img
                      src={profilePhoto}
                      alt="Vrunda Mundhra"
                      className="w-full h-60 sm:h-72 object-cover"
                      style={{ filter: "sepia(0.15) contrast(1.05)", objectPosition: "center 30%" }}
                    />
                  </div>
                  <p
                    className="text-xs sm:text-sm text-[#2a2018] leading-relaxed"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    As an avid reader, she continuously draws inspiration from literature,
                    which has sharpened her writing skills and enhanced her storytelling
                    ability. From qawwalis to ghazals, short films to poetry, art in all
                    its forms drives her to feel better, think better, and see better.
                  </p>
                </div>
              </div>

              {/* Bottom decorative line */}
              <div className="mt-6 pt-4 border-t border-[#c4a882]/40 flex items-center justify-between">
                <span className="text-[7px] sm:text-[8px] tracking-[0.15em] text-[#8a7a62]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  &copy; THE VRUNDA CHRONICLE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Block 3: Pull Quote (Black) ─────────────────────────────── */}
      <div className="bg-black py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="text-[120px] sm:text-[200px] lg:text-[280px] text-white/[0.03] font-bold leading-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "
          </span>
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="inline-block wave-text wave-1">I</span>{" "}
              <span className="inline-block wave-text wave-2">write</span>{" "}
              <span className="inline-block wave-text wave-3">stories</span>{" "}
              <span className="inline-block wave-text wave-4">that</span>{" "}
              <span className="inline-block wave-text wave-5">make</span>
              <br />
              <span className="inline-block wave-text wave-6 text-red-600">people</span>{" "}
              <span className="inline-block wave-text wave-7 text-red-600">feel.</span>
            </p>
            <style>{`
              .wave-text {
                animation: wave 3s ease-in-out infinite;
              }
              .wave-1 { animation-delay: 0s; }
              .wave-2 { animation-delay: 0.15s; }
              .wave-3 { animation-delay: 0.3s; }
              .wave-4 { animation-delay: 0.45s; }
              .wave-5 { animation-delay: 0.6s; }
              .wave-6 { animation-delay: 0.75s; }
              .wave-7 { animation-delay: 0.9s; }
              @keyframes wave {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-8px); }
              }
            `}</style>
          </motion.blockquote>
        </div>
      </div>

    </section>
  );
}
