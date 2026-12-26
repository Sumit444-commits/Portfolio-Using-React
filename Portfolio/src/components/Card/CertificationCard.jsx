import { FaExternalLinkAlt } from "react-icons/fa";

const CertificationCard = ({ cert, darkMode, onViewCertificate }) => (
  <button
    type="button"
    onClick={() => onViewCertificate(cert)}
    aria-label={`View certificate: ${cert.title}`}
    className={`w-full h-full flex flex-col text-left overflow-hidden rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${darkMode ? "bg-gray-800 border-gray-700 hover:border-blue-400" : "bg-white border-gray-200 hover:border-blue-500"}`}
  >
    <div className={`w-full aspect-[16/10] p-3 flex items-center justify-center border-b ${darkMode ? "bg-gray-900 border-gray-700" : "bg-gray-50 border-gray-200"}`}>
      <img src={cert.image} alt={cert.title} loading="lazy" className="max-w-full max-h-full w-auto h-auto object-contain" />
    </div>
    <div className="w-full flex-1 flex flex-col px-5 py-5">
      <h3 className={`text-lg font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>{cert.title}</h3>
      <p className={`text-sm font-medium mb-2 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>{cert.issuer}</p>
      <p className={`text-sm mb-5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{cert.dateLabel || "Issued"}: {cert.date}</p>
      <span className={`flex items-center gap-2 mt-auto text-sm font-medium ${darkMode ? "text-blue-400" : "text-blue-700"}`}>
        View Certificate <FaExternalLinkAlt size={12} aria-hidden="true" />
      </span>
    </div>
  </button>
);

export default CertificationCard;
