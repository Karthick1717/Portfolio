const skills = [
  "Java",
  "Spring Boot",
  "React",
  "Node.js",
  "MongoDB",
  "Redux",
  "Tailwind",
  "Git",
]

function Skills() {

  return (

    <section id="skills" className="py-20 max-w-6xl mx-auto px-6">

      <h2 className="text-3xl font-bold text-accent text-center mb-10">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="p-6 text-center bg-highlight rounded-lg hover:scale-105 transition"
          >
            {skill}
          </div>
        ))}

      </div>

    </section>

  )
}

export default Skills