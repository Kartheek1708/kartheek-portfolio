import { useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useSpring } from "framer-motion";

/* ====== EDUCATION DETAILS ====== */

const NXTWAVE_SKILLS = [
    { name: "HTML" }, { name: "CSS" }, { name: "Bootstrap" }, { name: "Flexbox" },
    { name: "JavaScript" }, { name: "React" }, { name: "Tailwind CSS" }, { name: "Python" },
    { name: "SQL" }, { name: "Node.js", learning: true },
    { name: "Express.js", learning: true },
    { name: "MongoDB"},
    { name: "DSA with Python", learning: true },
    { name: "GenAI" }, { name: "LLM apps" }, { name: "RAG" },
    { name: "Agentic RAG" }, { name: "AI automation" },
];

/* ================================= */

// Timeline lo oka entry
function Entry({ children }) {
    return (
        <motion.div
            className="relative pl-10 md:pl-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
        >
            <span className="ping-dot absolute left-[7px] top-8 h-3.5 w-3.5 rounded-full bg-sig md:left-[15px]" />
            {children}
        </motion.div>
    );
}

function PresentBadge() {
    return (
        <span className="inline-flex items-center gap-2 rounded-full bg-sig/15 px-3 py-1 text-xs font-semibold text-sig">
            <span className="h-1.5 w-1.5 rounded-full bg-sig" /> Present
        </span>
    );
}

export default function Education() {

    // Timeline line scroll chesthe kindiki draw avtundi
    const lineRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: lineRef,
        offset: ["start 75%", "end 60%"]
    });
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 24
    });

    return (
        <section id="education" className="relative bg-bg px-[6vw] py-24 md:px-[5vw] md:py-32">
            <div className="mx-auto max-w-5xl">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sig">
                        Education
                    </p>

                    <h2 className="mt-3 text-[clamp(38px,6vw,76px)] font-extrabold leading-none tracking-[-0.045em]">
                        Where I <span className="outline-letter">learn</span>
                    </h2>

                    <p className="mt-5 max-w-xl text-mute">
                        My academic journey and professional training,
                        building a strong foundation in computer science and technology.
                    </p>
                </motion.div>

                <div ref={lineRef} className="relative mt-14 space-y-10">

                    {/* Timeline line */}
                    <div className="absolute bottom-0 left-[13px] top-0 w-px bg-[#1c1d25] md:left-[21px]" />

                    <motion.div
                        className="absolute bottom-0 left-[13px] top-0 w-px origin-top bg-sig md:left-[21px]"
                        style={{ scaleY }}
                    />

                    {/* 1) B.TECH */}
                    <Entry>
                        <div className="rounded-3xl border border-[#1c1d25] bg-[#0b0b10] p-6 md:p-8">

                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-sm text-mute">2024 to 2028</span>
                                <PresentBadge />
                            </div>

                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                                B.Tech CSE (AI and ML)
                            </h3>

                            <p className="mt-1 text-mute">
                                Godavari Global University, Rajamahendravaram, Andhra Pradesh
                            </p>

                            <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-5">

                                <div>
                                    <p className="text-xs uppercase tracking-widest text-mute">
                                        CGPA
                                    </p>
                                    <p className="text-5xl font-extrabold tracking-tight text-sig">
                                        9.02
                                    </p>
                                </div>

                                <div className="min-w-[200px] flex-1">
                                    <p className="mb-2 text-xs uppercase tracking-widest text-mute">
                                        Currently in year 3 of 4
                                    </p>

                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4].map((y) => (
                                            <span
                                                key={y}
                                                className={`h-2 flex-1 rounded-full ${
                                                    y < 3
                                                        ? "bg-sig"
                                                        : y === 3
                                                        ? "bg-sig/50 ping-dot"
                                                        : "bg-[#1c1d25]"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </Entry>

                    {/* 2) NXTWAVE */}
                    <Entry>
                        <div className="rounded-3xl border border-sig/40 bg-[#0b0b10] p-6 shadow-[0_20px_60px_-25px_rgba(124,156,255,.45)] md:p-8">

                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-sm text-mute">
                                    Jan 2026 to Present
                                </span>

                                <PresentBadge />

                                <span className="rounded-full border border-[#2b2c36] px-3 py-1 text-xs text-mute">
                                    Training program
                                </span>
                            </div>

                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                                CCBP 4.0 Academy
                            </h3>

                            <p className="mt-1 text-mute">
                                NxtWave, with training and placement support until I get a job.
                            </p>

                            <div className="mt-6">
                                <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-sig">
                                    What I learned
                                </h4>

                                <div className="flex flex-wrap gap-2">
                                    {NXTWAVE_SKILLS.map((s) => (
                                        <span
                                            key={s.name}
                                            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${
                                                s.learning
                                                    ? "border-dashed border-sig/60"
                                                    : "border-[#23242c]"
                                            }`}
                                        >
                                            {s.name}

                                            {s.learning && (
                                                <span className="rounded-full bg-sig/15 px-2 py-0.5 text-[11px] font-semibold text-sig">
                                                    learning
                                                </span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </Entry>

                    {/* 3) INTERMEDIATE */}
                    <Entry>
                        <div className="rounded-3xl border border-[#1c1d25] bg-[#0b0b10] p-6 md:p-8">

                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-sm text-mute">
                                    2022 to 2024
                                </span>
                            </div>

                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                                Intermediate (MPC)
                            </h3>

                            <p className="mt-1 text-mute">
                                Sri Saraswati Junior College
                            </p>

                            <div className="mt-6">
                                <p className="text-xs uppercase tracking-widest text-mute">
                                    Percentage
                                </p>

                                <p className="text-5xl font-extrabold tracking-tight text-sig">
                                    94.2%
                                </p>
                            </div>

                        </div>
                    </Entry>

                    {/* 4) SSC */}
                    <Entry>
                        <div className="rounded-3xl border border-[#1c1d25] bg-[#0b0b10] p-6 md:p-8">

                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-sm text-mute">
                                    2020 to 2021
                                </span>
                            </div>

                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                                SSC (10th Standard)
                            </h3>

                            <p className="mt-1 text-mute">
                                ZP High School, Bodavada
                            </p>

                            <div className="mt-6">
                                <p className="text-xs uppercase tracking-widest text-mute">
                                    Percentage
                                </p>

                                <p className="text-5xl font-extrabold tracking-tight text-sig">
                                    86.4%
                                </p>
                            </div>

                        </div>
                    </Entry>

                </div>
            </div>
        </section>
    );
}