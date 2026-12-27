import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CERTIFICATES = [
  // FutureSkills Prime
  {
    title: "CCBP 4.0 Academy",
    organization: "FutureSkills Prime",
    category: "4.0 Tech",
    date: "December 2026",
    image: "/certificates/ccbp4.0.png",
  },
  {
    title: "Gen AI Certification Program",
    organization: "FutureSkills Prime",
    category: "Generative AI",
    date: "December 2026",
    image: "/certificates/featureskillprime_genai.png",
  },
  {
    title: "Full Stack Web Development Hybrid Training Program",
    organization: "FutureSkills Prime",
    category: "Full Stack Development",
    date: "",
    image: "/certificates/featureskillprime_fullstack.png",
  },
  {
    title: "Course on Python",
    organization: "FutureSkills Prime",
    category: "Python",
    date: "",
    image: "/certificates/featureskillprime_python.png",
  },

  // NxtWave
  {
    title: "Build Your Own AI Vision Chatbot Workshop",
    organization: "NxtWave",
    category: "Generative AI",
    image: "/certificates/ai-vision-chatbot.webp",
  },
  {
    title: "Responsive Web Design Using Flexbox",
    organization: "NxtWave",
    category: "Web Development",
    image: "/certificates/flexbox.webp",
  },
  {
    title: "JavaScript Essentials",
    organization: "NxtWave",
    category: "JavaScript",
    image: "/certificates/javascript-essentials.webp",
  },
  {
    title: "Build Your Own Dynamic Web Application",
    organization: "NxtWave",
    category: "Web Development",
    image: "/certificates/dynamic-web-application.webp",
  },
  {
    title: "Programming Foundations with Python",
    organization: "NxtWave",
    category: "Python",
    image: "/certificates/python-foundations.webp",
  },
  {
    title: "Introduction to Databases",
    organization: "NxtWave",
    category: "Database",
    image: "/certificates/introduction-to-databases.webp",
  },
  {
    title: "Build Your Own Responsive Website",
    organization: "NxtWave",
    category: "Web Development",
    image: "/certificates/responsive-website.webp",
  },
  {
    title: "Build Your Own Static Website",
    organization: "NxtWave",
    category: "Web Development",
    image: "/certificates/static-website.webp",
  },

  // College
  {
    title: "GGU Hack Fest '26",
    organization: "Godavari Global University",
    category: "Hackathon",
    date: "2026",
    image: "/certificates/ggu-hackfest-2026.webp",
  },
];

export default function Certifications() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedCertificate =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] : null;

  const closeLightbox = () => setSelectedIndex(null);

  const nextCertificate = () => {
    setSelectedIndex((prev) => (prev + 1) % CERTIFICATES.length);
  };

  const previousCertificate = () => {
    setSelectedIndex(
      (prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
  };

  return (
    <section id="certifications" className="relative mx-auto max-w-7xl px-6 py-24 md:px-10">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-sig">
          My Achievements
        </p>

        <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
          Certifications<span className="text-sig">.</span>
        </h2>

        <p className="mt-4 max-w-2xl text-mute">
          A collection of certifications, workshops, and achievements
          that reflect my continuous learning and growth.
        </p>
      </motion.div>

      {/* Certificate Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((certificate, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
            onClick={() => setSelectedIndex(index)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-[#23242c] bg-[#101018] transition-all duration-300 hover:border-sig"
          >
            <div className="flex h-48 items-center justify-center overflow-hidden bg-[#0b0b10] p-3">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <p className="mb-2 text-xs uppercase tracking-wider text-sig">
                {certificate.organization}
              </p>

              <h3 className="min-h-[48px] text-base font-semibold text-ink">
                {certificate.title}
              </h3>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-xs text-mute">
                  {certificate.category}
                </span>

                <span className="text-xs text-mute">
                  {certificate.date}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-[#23242c] bg-[#0b0b10] p-5 md:p-8"
            >
              <button
                onClick={closeLightbox}
                className="absolute right-4 top-4 text-2xl text-mute transition hover:text-white"
              >
                &times;
              </button>

              <div className="flex min-h-[250px] items-center justify-center md:min-h-[450px]">
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="max-h-[65vh] max-w-full object-contain"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm text-sig">
                  {selectedCertificate.organization}
                </p>

                <h3 className="mt-2 text-xl font-semibold text-ink">
                  {selectedCertificate.title}
                </h3>

                <p className="mt-2 text-sm text-mute">
                  {selectedCertificate.date}
                </p>
              </div>

              <div className="mt-6 flex justify-between">
                <button
                  onClick={previousCertificate}
                  className="rounded-lg border border-[#23242c] px-4 py-2 text-sm text-ink transition hover:border-sig"
                >
                  ← Previous
                </button>

                <button
                  onClick={nextCertificate}
                  className="rounded-lg border border-[#23242c] px-4 py-2 text-sm text-ink transition hover:border-sig"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}