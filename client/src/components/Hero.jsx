function Hero() {

  return (

    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >

      <h1 className="text-5xl md:text-6xl font-bold text-accent">
        Hi, I'm K.Karthick
      </h1>

      <p className="mt-6 max-w-xl text-lg">
        Full Stack Developer passionate about building clean and scalable
        web applications using modern technologies.
      </p>

      <div className="flex gap-6 mt-8">

        <a
          href="#projects"
          className="bg-accent text-primary px-6 py-3 rounded-lg hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-highlight px-6 py-3 rounded-lg hover:bg-highlight transition"
        >
          Contact Me
        </a>

      </div>

    </section>

  )
}

export default Hero