import { FaExternalLinkAlt, FaFilePdf, FaGithub } from "react-icons/fa";

export default function ProjectCard({
  image,
  imageFit = "cover",
  title,
  subtitle,
  description,
  technologies = [],
  viewLink,
  codeLink,
  thesisLink,
  darkMode = false,
}) {
  const primary = "inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors";
  const secondary = `inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${darkMode ? "border-gray-600 text-gray-200 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`;
  const hasLinks = Boolean(viewLink || codeLink || thesisLink);

  return (
    <article className={`flex flex-col h-full overflow-hidden rounded-xl border transition-colors ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
      <div className={`aspect-[16/10] border-b overflow-hidden ${darkMode ? "bg-gray-900 border-gray-700" : "bg-gray-100 border-gray-200"}`}>
        {image ? (
          <img src={image} alt={`${title} project screenshot`} loading="lazy"
            className={`block w-full h-full ${imageFit === "contain" ? "object-contain" : "object-cover"}`} />
        ) : (
          <div className="h-full w-full flex items-center justify-center px-5">
            <p className={`text-3xl font-semibold ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{title}</p>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>{title}</h3>
        {subtitle && <p className={`text-xs mb-3 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{subtitle}</p>}
        <p className={`text-sm leading-relaxed mb-4 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{description}</p>
        {technologies.length > 0 && (
          <p className={`text-xs leading-relaxed mb-4 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{technologies.join(" · ")}</p>
        )}
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-2 mt-auto pt-2">
            {viewLink && (
              <a href={viewLink} target="_blank" rel="noopener noreferrer" className={primary}>
                <FaExternalLinkAlt aria-hidden="true" size={12} /> Live Site
              </a>
            )}
            {codeLink && (
              <a href={codeLink} target="_blank" rel="noopener noreferrer" className={secondary}>
                <FaGithub aria-hidden="true" /> Code
              </a>
            )}
            {thesisLink && (
              <a href={thesisLink} target="_blank" rel="noopener noreferrer" className={secondary} title="Read selected pages from the GrainUp group thesis">
                <FaFilePdf aria-hidden="true" /> Thesis (selected pages)
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
