function About() {
  return (
    <section id="about" className="max-w-5xl px-6 py-20 mx-auto">

      {/* Heading */}
      <h2 className="mb-6 text-3xl font-bold text-primary">
        About Me
      </h2>

      {/* Content Card */}
      <div className="p-6 space-y-4 transition-all duration-300 border bg-background/60 backdrop-blur-md border-accent/20 rounded-xl hover:border-primary">

        <p className="leading-relaxed text-accent/80">
          I'm <span className="font-medium text-accent">K. Karthick</span>, a Computer Science Engineering student with a strong passion for building modern web applications. I enjoy turning ideas into real-world solutions and continuously improving my development skills.
        </p>

        <p className="leading-relaxed text-accent/80">
          I specialize in full stack development using 
          <span className="font-medium text-primary"> Java</span>, 
          <span className="font-medium text-primary"> React</span>, 
          <span className="font-medium text-primary"> Node.js</span>, and 
          <span className="font-medium text-primary"> MongoDB</span>. I have experience building projects like a video sharing platform and a hostel outpass management system.
        </p>

        <p className="leading-relaxed text-accent/80">
          I enjoy solving problems, learning new technologies, and writing clean, efficient code. My goal is to become a skilled software developer and contribute to impactful, scalable applications.
        </p>

        <p className="leading-relaxed text-accent/80">
          Currently, I am focused on improving my Data Structures & Algorithms, backend development, and building real-world projects to strengthen my portfolio.
        </p>

      </div>

    </section>
  )
}

export default About