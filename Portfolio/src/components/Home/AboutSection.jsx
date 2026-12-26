
import {
  FaCode,
  FaRocket,
  FaLightbulb,
  FaBrain,
  FaBriefcase,
  FaLaptopCode,
  FaBuilding,
  FaTrophy,
  FaCalendarAlt,
  FaCertificate,
} from "react-icons/fa";

import TiltImage from "../utils/TiltImage";
import NewsletterRecognition from "../Card/NewsletterRecognition";
import { certifications } from "../Data/CerticateData";

const AboutSection = ({darkMode,sectionRefs,handleViewCertificate}) => {
  return (
      <section
          id="about"
          ref={sectionRefs.about}
          className={`min-h-screen py-20 flex items-center transition-colors duration-300 relative ${
            darkMode
              ? "bg-gradient-to-br from-gray-900/95 to-gray-800/95"
              : "bg-gradient-to-br from-blue-50/95 to-white/95"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
            {/* Animated Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500">
                  About Me
                </span>
                <span
                  className={`absolute -bottom-2 left-1/4 w-1/2 h-1 rounded-full ${
                    darkMode ? "bg-blue-500" : "bg-blue-600"
                  } animate-pulse`}
                ></span>
              </h2>
              <p
                className={`max-w-2xl mx-auto text-lg ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Get to know my skills, projects, and what drives me as a
                software engineer.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-50 items-center mb-16">
              {/* Profile Image */}
              <div className="order-2 lg:order-1 flex justify-center lg:justify-end relative">
                <div className="relative w-72 h-72 md:w-96 md:h-96">
                  {/* Background gradient orb */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/10 to-purple-600/10 blur-xl animate-pulse"></div>

                  {/* Glow border */}
                  <div
                    className={`absolute -inset-2 rounded-full ${
                      darkMode ? "bg-blue-900/20" : "bg-blue-200/50"
                    } animate-pulse`}
                  ></div>

                  {/* Main image */}
                  <TiltImage
                    src="/images/heroImage.jpg"
                    alt="Sumit Sharma"
                    darkMode={darkMode}
                    className="w-full h-full rounded-2xl shadow-xl"
                  />

                  {/* Floating icons */}
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <FaCode className="text-white text-sm" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center shadow-lg animate-bounce delay-1000">
                    <FaBrain className="text-white text-sm" />
                  </div>
                  <div className="absolute top-8 -right-6 w-9 h-9 bg-amber-400 rounded-full flex items-center justify-center shadow-lg animate-bounce delay-500">
                    <FaLightbulb className="text-white text-xs" />
                  </div>
                  <div className="absolute bottom-12 -left-6 w-8 h-8 bg-sky-400 rounded-full flex items-center justify-center shadow-lg animate-bounce delay-1500">
                    <FaRocket className="text-white text-xs" />
                  </div>
                </div>
              </div>

              {/* Bio Text */}
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl md:text-3xl font-bold mb-6">
                  Heya! I'm <span className="text-blue-600">Sumit Sharma</span>
                </h3>
                <div
                  className={`space-y-4 text-lg ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  <p>
                    I completed my <span className="font-semibold text-blue-600">Bachelor of Engineering in Software Engineering</span> at Mehran University of Engineering and Technology (MUET), Jamshoro, in 2026.
                  </p>
                  <p>
                    My work includes full-stack web applications, REST APIs, Android apps and AI-assisted tools. I led GrainUp, my final-year team project for food donation coordination, and previously worked on Hiring360°, a recruitment software venture that has since closed.
                  </p>
                  <p>
                    I enjoy building practical software, working with new technologies and learning through hands-on projects.
                  </p>
                </div>

              </div>
            </div>
            {/* Same heading, spacing, card accents and hover treatment as Skills and Projects. */}
            <div id="experience" className="pt-16 pb-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
                  <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500">
                    Experience &amp; Recognition
                  </span>
                  <span className={`absolute -bottom-2 left-1/4 w-1/2 h-1 rounded-full ${darkMode ? "bg-blue-500" : "bg-blue-600"} animate-pulse`} />
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {name: "Hiring360°", role: "Former Co-founder & Full Stack Developer", date: "2026 · Closed", desc: "Developed recruitment software for résumé screening, scheduling and interviews. Previously incubated at MUET; the venture is no longer active.", Icon: FaBriefcase},
                  {name: "Freelance", role: "Full Stack Developer", date: "2024 – Present", desc: "Building and deploying client web applications with React, Node.js, Express and MongoDB.", Icon: FaLaptopCode},
                  {name: "DevelopersHub Corporation", role: "Full Stack Development Intern", date: "Feb – Mar 2026", desc: "Developed web features and REST APIs. Completed the internship with a Certificate of Achievement for exceptional performance.", certificateId: "developershub-achievement", Icon: FaBuilding},
                  {name: "ITSOLERA", role: "Web Development Intern", date: "Jan – Mar 2026", desc: "Contributed to web application features with a remote team.", certificateId: "itsolera-winter-internship", Icon: FaCode}
                ].map(({name, role, date, desc, Icon, certificateId}) => (
                  <article key={name} className={`p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 motion-safe:hover:-translate-y-2 border-l-4 border-blue-500 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${darkMode ? "bg-blue-900/30 text-blue-400" : "bg-blue-100 text-blue-700"}`}>
                        <Icon className="w-5 h-5" aria-hidden="true"/>
                      </div>
                      <div className="min-w-0">
                        <h3 className={`text-xl font-semibold leading-snug ${darkMode ? "text-white" : "text-gray-800"}`}>{role}</h3>
                        <p className={`font-medium mt-1 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>{name}</p>
                      </div>
                    </div>
                    <p className={`flex items-center gap-2 text-sm mb-3 ${darkMode ? "text-gray-400" : "text-gray-600"}`}><FaCalendarAlt aria-hidden="true" className="shrink-0"/> {date}</p>
                    <p className={`leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{desc}</p>
                    {certificateId && (
                      <button
                        type="button"
                        className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${darkMode ? "text-blue-400" : "text-blue-700"}`}
                        onClick={() => handleViewCertificate(certifications.find(cert => cert.id === certificateId))}
                      >
                        <FaCertificate aria-hidden="true" />
                        {certificateId === "developershub-achievement" ? "View achievement certificate" : "View selection certificate"}
                      </button>
                    )}
                  </article>
                ))}
              </div>
              <NewsletterRecognition darkMode={darkMode} />
              <div className={`mt-8 p-6 rounded-xl shadow-lg border-l-4 border-indigo-500 flex items-center gap-4 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
                <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${darkMode ? "bg-indigo-900/30 text-indigo-300" : "bg-indigo-100 text-indigo-700"}`}>
                  <FaTrophy className="w-5 h-5" aria-hidden="true"/>
                </div>
                <div>
                  <h3 className={`text-xl font-semibold ${darkMode ? "text-white" : "text-gray-800"}`}>Hack for Humanity (2024)</h3>
                  <p className={`mt-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>24th overall on Devpost.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default AboutSection