import { FaExternalLinkAlt, FaDownload } from "react-icons/fa";

const conceptPdf = "/documents/sumit-concept-001.pdf";

export default function DesignStudySection({ darkMode, sectionRefs }) {
  const subdued = darkMode ? "text-gray-300" : "text-gray-600";
  const surface = darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";

  return (
    <section
      id="design-studies"
      ref={sectionRefs["design-studies"]}
      className={`relative py-20 transition-colors duration-300 ${darkMode ? "bg-gradient-to-br from-gray-900/95 to-gray-800/95" : "bg-gradient-to-br from-blue-50/95 to-white/95"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold relative inline-block">
            <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500">Design Study</span>
            <span aria-hidden="true" className="absolute -bottom-2 left-1/4 w-1/2 h-1 rounded-full bg-blue-500" />
          </h2>
        </div>
        <article className={`max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1fr] rounded-xl overflow-hidden border ${surface}`}>
          <figure className="bg-slate-950">
            <img
              src="/images/concept-001/hero.webp"
              alt="AI-assisted watch concept render showing proposed dark and light dial colours"
              loading="lazy"
              width="1280"
              height="853"
              className="w-full h-auto object-contain"
            />
            <figcaption className="px-4 py-3 text-xs text-slate-300">AI-assisted concept rendering.</figcaption>
          </figure>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <p className={`text-sm mb-2 ${subdued}`}>Personal concept · 2026</p>
            <h3 className={`text-2xl font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>SUMIT Concept 001</h3>
            <p className={`text-sm leading-relaxed mb-4 ${subdued}`}>
              A personal design idea for a colour-changing watch dial, explored through AI-assisted visuals and preliminary research.
            </p>
            <p className={`text-sm leading-relaxed mb-5 ${subdued}`}>
              Concept only. No physical prototype or verified material testing.
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={conceptPdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
                <FaExternalLinkAlt aria-hidden="true" size={12} /> View concept PDF
              </a>
              <a href={conceptPdf} download="SUMIT_Concept_001.pdf" className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border text-sm font-medium transition-colors ${darkMode ? "border-gray-600 hover:bg-gray-700" : "border-gray-300 hover:bg-gray-100"}`}>
                <FaDownload aria-hidden="true" size={12} /> Download
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
