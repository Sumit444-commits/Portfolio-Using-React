import { FaNewspaper, FaExternalLinkAlt, FaSearchPlus } from "react-icons/fa";

const previews = [
  {
    title: "Newsletter cover",
    image: "/images/recognition/ses-muet-cover.webp",
  },
  {
    title: "My feature · Page 37",
    image: "/images/recognition/ses-muet-feature.webp",
  }
];

export default function NewsletterRecognition({ darkMode }) {
  return (
    <article
      id="newsletter-recognition"
      className={`mt-8 p-6 md:p-8 rounded-xl shadow-lg border-l-4 border-blue-500 ${darkMode ? "bg-gray-800" : "bg-white"}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-8 items-center">
        <div className="min-w-0">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${darkMode ? "bg-blue-900/30 text-blue-400" : "bg-blue-100 text-blue-700"}`}>
              <FaNewspaper className="w-5 h-5" aria-hidden="true"/>
            </div>
            <div className="min-w-0">
              <h3 className={`text-xl md:text-2xl font-semibold leading-snug ${darkMode ? "text-white" : "text-gray-800"}`}>
                Featured in SES MUET Newsletter
              </h3>
              <p className={`mt-1 font-medium ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Software Engineering Society, MUET</p>
            </div>
          </div>
          <p className={`mt-5 text-sm font-medium ${darkMode ? "text-gray-400" : "text-gray-600"}`}>7th Edition · 2024–2025 · Page 37</p>
          <p className={`mt-3 leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            Featured in the achievements section of the department newsletter for my software development work and professional experience.
          </p>
          <a href="https://sesmuet.com/Newsletter%202024-2025%207th%20Edition.pdf" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 mt-6 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-sm font-semibold text-white rounded-lg transition-colors shadow-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-500">
            <FaExternalLinkAlt className="w-3.5 h-3.5" aria-hidden="true"/>
            Read newsletter (PDF)
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 items-start">
          {previews.map(({ title, image }) => (
            <a key={image} href={image} target="_blank" rel="noopener noreferrer"
              aria-label={`Open newsletter page: ${title}`}
              className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-500 rounded-lg">
              <div className={`relative overflow-hidden rounded-lg border shadow-sm transition-shadow group-hover:shadow-md ${darkMode ? "border-gray-600" : "border-gray-200"}`}>
                <img src={image} alt={title} loading="lazy" className="block w-full h-auto object-contain" />
                <span className="absolute bottom-2 right-2 rounded-md bg-gray-900/80 text-white p-2 group-hover:bg-blue-600 transition-colors"><FaSearchPlus className="w-3.5 h-3.5" aria-hidden="true"/></span>
              </div>
              <p className={`mt-2 text-xs sm:text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{title}</p>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
