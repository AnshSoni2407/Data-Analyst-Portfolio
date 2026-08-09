import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import completion from "../assets/completion-certificate.png";
// import completion from "../assets/completion-certificate.png";
// import completion from "../assets/completion-certificate.png";
// import completion from "../assets/completion-certificate.png";

interface Cert {
  icon: string;
  name: string;
  org: string;
  img: string;
}

const certs: Cert[] = [
  {
    icon: "🎓",
    name: "Data Analytics With Gen AI",
    org: "Brillica Services · 2026",
    img: completion,
  },
  {
    icon: "📊",
    name: "Tableau Desktop ",
    org: "Brillica Services · 2026",
    img: completion,
  },
  {
    icon: "🐍",
    name: "Python for Data Analytics",
    org: "Brillica Services · 2026",
    img: completion,
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!selectedCert) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        modalContentRef.current &&
        !modalContentRef.current.contains(e.target as Node)
      ) {
        setSelectedCert(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedCert]);

  // Close on Escape key
  useEffect(() => {
    if (!selectedCert) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSelectedCert(null);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="relative z-[1] py-20 px-12 max-w-[1200px] mx-auto"
    >
      <div className="section-label"></div>
      <h2 className="font-serif text-[clamp(32px,3.5vw,48px)] leading-[1.1] tracking-[-0.01em] mb-8">
        Certifications
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 fade-up">
        {certs.map((cert) => (
          <div
            key={cert.name}
            onClick={() => setSelectedCert(cert)}
            className="bg-surface border border-border rounded-xl px-5 py-6 text-center transition-all duration-200 hover:border-accent/30 hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="text-[32px] mb-3">{cert.icon}</div>
            <div className="font-sans text-[13px] font-semibold text-text mb-1.5 leading-[1.3]">
              {cert.name}
            </div>
            <div className="font-mono text-[10px] text-text-muted tracking-[0.05em]">
              {cert.org}
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen certificate preview modal — portaled to body to escape stacking context */}
      {selectedCert &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-hidden bg-black/80 backdrop-blur-sm">
            <div
              ref={modalContentRef}
              className="relative flex items-center justify-center max-w-full max-h-full"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute -top-3 -right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-surface border border-border text-text hover:bg-accent hover:text-bg transition-colors duration-200 text-lg font-bold leading-none cursor-pointer"
                aria-label="Close preview"
              >
                ×
              </button>

              <img
                src={selectedCert.img}
                alt={`${selectedCert.name} certificate`}
                className="block w-auto h-auto max-w-[calc(100vw-32px)] max-h-[calc(100vh-32px)] rounded-lg object-contain shadow-2xl"
              />
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
