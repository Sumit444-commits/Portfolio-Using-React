import { useEffect, useRef } from "react";
import { FaTimes } from "react-icons/fa";

const CertificateModal = ({ certificate, onClose, darkMode }) => {
  const closeButton = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!certificate) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onCloseRef.current();
      // The close button is the only interactive element in the dialog.
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [certificate]);

  if (!certificate) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/75 flex items-center justify-center p-3 sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="certificate-dialog-title"
        className={`rounded-xl w-full max-w-4xl max-h-[94vh] overflow-auto shadow-2xl ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"}`}
        onClick={(event) => event.stopPropagation()}>
        <div className={`p-4 sm:p-5 flex justify-between items-start gap-4 border-b ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
          <div>
            <h3 id="certificate-dialog-title" className="text-lg sm:text-xl font-bold">{certificate.title}</h3>
            <p className={`mt-1 text-sm ${darkMode ? "text-blue-300" : "text-blue-700"}`}>{certificate.issuer}</p>
          </div>
          <button ref={closeButton} type="button" aria-label="Close certificate"
            className={`shrink-0 rounded-md p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
            onClick={onClose}>
            <FaTimes size={21} aria-hidden="true"/>
          </button>
        </div>
        <div className="p-3 sm:p-5">
          <img src={certificate.image} alt={certificate.title + " certificate"} className="w-full h-auto rounded-md" />
          <div className={`mt-4 text-center text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            <p>{certificate.dateLabel || "Issued"}: {certificate.date}</p>
            {certificate.description && <p className="mt-2">{certificate.description}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
