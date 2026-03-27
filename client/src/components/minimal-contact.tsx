import { motion } from "framer-motion";
import earthImage from "@assets/earth2.png";

// ── Main Component ───────────────────────────────────────────────────────────

export function MinimalContact() {
  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
      {/* Stars */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 12% 22%, rgba(255,255,255,0.6) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 35% 68%, rgba(255,255,255,0.8) 50%, transparent 50%),
              radial-gradient(1px 1px at 58% 15%, rgba(255,255,255,0.5) 50%, transparent 50%),
              radial-gradient(1px 1px at 82% 45%, rgba(255,255,255,0.4) 50%, transparent 50%),
              radial-gradient(1.5px 1.5px at 25% 88%, rgba(255,255,255,0.7) 50%, transparent 50%),
              radial-gradient(1px 1px at 70% 78%, rgba(255,255,255,0.5) 50%, transparent 50%),
              radial-gradient(1px 1px at 92% 12%, rgba(255,255,255,0.6) 50%, transparent 50%),
              radial-gradient(1px 1px at 48% 52%, rgba(255,255,255,0.3) 50%, transparent 50%)
            `,
            backgroundSize: "250px 250px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal italic text-white mb-12 sm:mb-16 text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Let's Connect
          </h2>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* ── Left: Realistic Earth ──────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <img
                  src={earthImage}
                  alt="Earth from space with Mumbai pinned"
                  className="w-64 h-64 sm:w-76 sm:h-76 md:w-[22rem] md:h-[22rem] object-cover rounded-full"
                  style={{
                    boxShadow: "0 0 40px rgba(80,160,255,0.2), 0 0 80px rgba(60,130,255,0.1)",
                  }}
                />

                {/* Caption */}
                <p
                  className="text-base sm:text-lg md:text-xl font-extrabold text-white tracking-[0.2em] text-center mt-5 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  📍 Where I am located
                </p>

                {/* Shadow */}
                <div
                  className="mx-auto mt-3 h-4 rounded-full opacity-25"
                  style={{
                    width: "55%",
                    background: "radial-gradient(ellipse, rgba(74,144,217,0.5) 0%, transparent 70%)",
                    filter: "blur(4px)",
                  }}
                />
              </div>
            </motion.div>

            {/* ── Right: Postcard ─────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center"
            >
              <div
                className="relative w-full max-w-lg lg:max-w-xl"
                style={{ transform: "rotate(0deg)" }}
              >
                {/* Airmail border */}
                <div
                  className="absolute inset-0 rounded"
                  style={{
                    background: `
                      repeating-linear-gradient(
                        -45deg,
                        #c23a22 0px, #c23a22 8px,
                        #f5ece0 8px, #f5ece0 16px,
                        #2a5599 16px, #2a5599 24px,
                        #f5ece0 24px, #f5ece0 32px
                      )
                    `,
                  }}
                />

                {/* Inner card */}
                <div
                  className="relative m-[6px] sm:m-[8px] rounded-sm overflow-hidden"
                  style={{
                    background: "linear-gradient(155deg, #faf6ef 0%, #f3ebdd 40%, #ede3d1 100%)",
                    boxShadow: "inset 0 0 30px rgba(0,0,0,0.04)",
                  }}
                >
                  {/* Paper grain */}
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='1' height='1' fill='%23000' fill-opacity='0.3'/%3E%3C/svg%3E")`,
                      backgroundSize: "4px 4px",
                    }}
                  />
                  {/* Subtle coffee ring */}
                  <div
                    className="absolute rounded-full opacity-[0.04]"
                    style={{
                      bottom: "10%", right: "10%", width: "70px", height: "70px",
                      border: "3px solid #6B4423",
                      filter: "blur(2px)",
                    }}
                  />

                  <div className="relative flex min-h-[300px] sm:min-h-[340px] lg:min-h-[360px]">
                    {/* ── Left half: message ── */}
                    <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between border-r border-dashed border-[#c4a882]/50">
                      <div>
                        <p
                          className="text-[9px] tracking-[0.25em] text-[#9a8a72] uppercase mb-3"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          From the desk of
                        </p>
                        <p
                          className="text-xl sm:text-2xl font-bold text-[#2a1f14] leading-tight"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          Vrunda
                          <br />
                          Mundhra
                        </p>
                        <p
                          className="text-xs sm:text-sm text-[#7a6a55] italic font-semibold mt-2"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          Writer &amp; Creative Storyteller
                        </p>
                      </div>

                      <div className="mt-6">
                        <p
                          className="text-xs sm:text-sm italic text-[#6b5a48] leading-relaxed"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          "Let's create something
                          <br />
                          meaningful together."
                        </p>
                        <div className="mt-2 w-16 h-px bg-[#c4a882]/50" />
                      </div>
                    </div>

                    {/* ── Right half: address / details ── */}
                    <div className="flex-1 p-5 sm:p-7 flex flex-col">
                      {/* Stamp area */}
                      <div className="flex justify-end mb-5">
                        <div
                          className="w-[80px] h-[96px] sm:w-[90px] sm:h-[108px] flex flex-col items-center justify-center relative"
                          style={{
                            background: "linear-gradient(160deg, #c23a22 0%, #a82e18 100%)",
                            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 2px 2px 6px rgba(0,0,0,0.25)",
                            transform: "rotate(0deg)",
                          }}
                        >
                          <div className="absolute inset-[2px] border border-dashed border-white/25" />
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white/85 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
                            <line x1="16" y1="8" x2="2" y2="22" />
                            <line x1="17.5" y1="15" x2="9" y2="15" />
                          </svg>
                        </div>

                      </div>

                      {/* Contact lines */}
                      <div className="space-y-0 flex-1 mt-4 sm:mt-6">
                        <a
                          href="mailto:vrunda.mundhra23@gmail.com"
                          className="flex items-center gap-2 py-2.5 border-b border-[#c4a882]/30 group"
                        >
                          <svg className="w-3.5 h-3.5 text-[#6b5a48] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                          <span
                            className="text-[11px] sm:text-sm text-[#3a2a1a] font-semibold group-hover:text-[#1a1008] transition-colors"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            vrunda.mundhra23@gmail.com
                          </span>
                        </a>

                        <a
                          href="https://www.linkedin.com/in/vrundawrites/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 py-2.5 border-b border-[#c4a882]/30 group"
                        >
                          <svg className="w-3.5 h-3.5 text-[#6b5a48] flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                          <span
                            className="text-[11px] sm:text-sm text-[#3a2a1a] font-semibold group-hover:text-[#1a1008] transition-colors"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            linkedin.com/in/vrundawrites
                          </span>
                        </a>

                        <a
                          href="tel:+918155022240"
                          className="flex items-center gap-2 py-2.5 border-b border-[#c4a882]/30 group"
                        >
                          <svg className="w-3.5 h-3.5 text-[#6b5a48] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                          </svg>
                          <span
                            className="text-[11px] sm:text-sm text-[#3a2a1a] font-semibold group-hover:text-[#1a1008] transition-colors"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                          >
                            +91 8155022240
                          </span>
                        </a>

                        {/* Empty ruled line for authenticity */}
                        <div className="py-2.5 border-b border-[#c4a882]/30" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
