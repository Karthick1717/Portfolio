import { useState } from "react"
import { FaGithub } from "react-icons/fa"
import { FiExternalLink } from "react-icons/fi"

import proj1 from "../assets/Project_1.png"
import proj2 from "../assets/Project_2.png"

const projects = [
  {
    title: "Video Sharing Platform",
    desc: "Upload and watch videos.",
    details:
      "Users can upload, stream, like, comment, and subscribe to videos.",
    image: proj1,
    tech: ["React", "Firebase", "Redux", "Tailwind"],
    github: "https://github.com/Karthick1717/Youtube_Clone_Mern",
    live: "https://cloneyt-ec267.web.app/",
  },
  {
    title: "Hostel Outpass System",
    desc: "Students can apply for hostel outpass online.",
    details:
      "Students can request outpasses digitally. Wardens approve/reject with notifications.",
    image: proj2,
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/Karthick1717/",
    live: "https://kasc-hostel.web.app/",
  },
]

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="max-w-6xl px-4 py-16 mx-auto sm:px-6 sm:py-20">

      {/* Heading */}
      <h2 className="mb-10 text-2xl font-bold text-center sm:mb-12 sm:text-3xl text-primary">
        Projects
      </h2>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">

        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col justify-between p-5 transition border sm:p-6 rounded-xl border-accent/20 bg-background/60 backdrop-blur-md hover:shadow-xl"
          >

            {/* Content */}
            <div>
              <h3 className="mb-2 text-lg font-semibold sm:text-xl text-accent">
                {project.title}
              </h3>

              <p className="mb-4 text-sm sm:text-base text-accent/80">
                {project.desc}
              </p>
            </div>

            {/* Button */}
            <button
              onClick={() => setSelectedProject(project)}
              className="self-start px-4 py-2 mt-2 text-sm font-medium text-white transition rounded-lg bg-primary hover:bg-primary/80 hover:scale-105"
            >
              View Project
            </button>

          </div>
        ))}

      </div>

      {/* 🔥 Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center px-2 bg-black/60"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-[95%] sm:w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-xl"
          >

            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute text-gray-600 top-3 right-3 hover:text-black"
            >
              ✕
            </button>

            {/* Image */}
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="object-cover w-full h-40 sm:h-48 md:h-56"
            />

            <div className="p-5 sm:p-6">

              {/* Title */}
              <h3 className="mb-3 text-xl font-bold sm:text-2xl">
                {selectedProject.title}
              </h3>

              {/* Details */}
              <p className="mb-4 text-sm text-gray-700 sm:text-base">
                {selectedProject.details}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs text-indigo-600 bg-indigo-100 rounded-md sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">

                {/* GitHub */}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full gap-2 px-4 py-2 text-white transition bg-gray-900 rounded-lg sm:w-auto hover:bg-black hover:scale-105"
                  >
                    <FaGithub />
                    Code
                  </a>
                )}

                {/* Live Demo */}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full gap-2 px-4 py-2 text-white transition bg-indigo-600 rounded-lg sm:w-auto hover:bg-indigo-700 hover:scale-105"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>
                )}

              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  )
}

export default Projects