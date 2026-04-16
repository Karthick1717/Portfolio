const skills = [
  "Java",
  "Spring Boot",
  "React",
  "Node.js",
  "MongoDB",
  "Redux",
  "Tailwind",
  "Git",
  "Firebase",
  "Vercel"
]

function Skills() {

  const firstRow = skills.slice(0, 4)
  const secondRow = skills.slice(4)

  return (
    <section id="skills" className="max-w-6xl px-6 py-20 mx-auto overflow-hidden">

      {/* Heading */}
      <h2 className="mb-12 text-3xl font-bold text-center text-primary">
        Skills
      </h2>

      {/* Row 1 */}
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee">

          {[...firstRow, ...firstRow, ...firstRow].map((skill, index) => (
            <div
              key={index}
              className="mx-3 min-w-[160px] p-6 text-center rounded-xl 
                         bg-background/60 backdrop-blur-md 
                         border border-accent/20 
                         text-accent font-medium
                         hover:border-primary 
                         hover:text-primary
                         transition-colors duration-300"
            >
              {skill}
            </div>
          ))}

        </div>
      </div>

      {/* Row 2 */}
      <div className="mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee-reverse">

          {[...secondRow, ...secondRow, ...secondRow].map((skill, index) => (
            <div
              key={index}
              className="mx-3 min-w-[160px] p-6 text-center rounded-xl 
                         bg-background/60 backdrop-blur-md 
                         border border-accent/20 
                         text-accent font-medium
                         hover:border-primary 
                         hover:text-primary
                         transition-colors duration-300"
            >
              {skill}
            </div>
          ))}

        </div>
      </div>

    </section>
  )
}

export default Skills