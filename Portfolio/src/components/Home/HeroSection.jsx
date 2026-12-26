
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,

} from "react-icons/fa";

import EngineeringBlueprint from "../utils/EngineeringBlueprint";
import Typewriter from "../utils/TypeWriter";
import { roles } from "../Data/RolesData";




const HeroSection = ({darkMode,sectionRefs}) => {

  const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

  return (
     <section
          id="home"
          ref={sectionRefs.home}
          className={`min-h-screen pt-20 flex items-center transition-colors duration-300 relative overflow-hidden ${
            darkMode
              ? "bg-gradient-to-br from-gray-900 to-gray-800"
              : "bg-gradient-to-br from-blue-50 to-slate-100"
          }`}
        >


          <EngineeringBlueprint darkMode={darkMode} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-1/2 mb-10 md:mb-0 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Heya,
                  <span className="block">
                    I'm <span className={darkMode ? "text-blue-400" : "text-blue-700"}>Sumit Sharma</span>
                  </span>
                </h1>
                <Typewriter texts={roles} speed={90} darkMode={darkMode} />
                <p className={`text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                  Software Engineering graduate from MUET.
                </p>
                <p className={`mt-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Karachi, Pakistan</p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-8">
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
                  >
                    View My Work
                  </button>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className={`px-6 py-3 rounded-md font-medium transition-colors ${
                      darkMode
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Contact Me
                  </button>
                </div>

                {/* Social links */}
                <div className="flex justify-center md:justify-start gap-4 mt-8">
                  <a
                    href="https://github.com/Sumit444-commits" aria-label="GitHub"
                    target="_blank" rel="noopener noreferrer"
                    className={`p-3 rounded-full transition transform hover:scale-110 ${
                      darkMode
                        ? "bg-gray-700 text-white hover:bg-gray-600"
                        : "bg-white text-gray-800 hover:bg-gray-100"
                    } shadow-md`}
                  >
                    <FaGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sumit-sharma-a0b2c7" aria-label="LinkedIn"
                    target="_blank" rel="noopener noreferrer"
                    className={`p-3 rounded-full transition transform hover:scale-110 ${
                      darkMode
                        ? "bg-gray-700 text-white hover:bg-blue-600"
                        : "bg-white text-blue-600 hover:bg-blue-100"
                    }
                   
                    shadow-md`}
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href="https://www.instagram.com/codes.software/" aria-label="Instagram"
                    target="_blank" rel="noopener noreferrer"
                    className={`p-3 rounded-full transition transform hover:scale-110 ${
                      darkMode
                        ? "bg-gray-700 text-white hover:bg-pink-600"
                        : "bg-white text-pink-600 hover:bg-pink-100"
                    } shadow-md`}
                  >
                    <FaInstagram />
                  </a>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-center relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 relative">
                  <img
                    src="/images/heroImage2.jpg"
                    alt="Sumit Sharma"
                    className={`w-full h-full object-cover rounded-full border-4 shadow-lg ${darkMode ? "border-slate-700" : "border-white"}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default HeroSection