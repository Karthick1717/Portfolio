const projects = [
  {
    title: "Hostel Outpass System",
    desc: "Students can apply for hostel outpass online and wardens approve requests.",
  },
  {
    title: "Video Sharing Platform",
    desc: "A platform where users can upload and watch videos.",
  },
]

function Projects() {

  return (

    <section id="projects" className="py-20 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold text-accent text-center mb-10">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border border-highlight rounded-lg hover:shadow-lg transition"
          >

            <h3 className="text-xl font-bold mb-3">
              {project.title}
            </h3>

            <p>{project.desc}</p>

          </div>
        ))}

      </div>

    </section>

  )
}

export default Projects