function Contact() {
  return (
    <section id="contact" className="py-20 text-center bg-background">

      {/* Heading */}
      <h2 className="mb-6 text-3xl font-bold text-primary">
        Contact
      </h2>

      {/* Email */}
      <p className="text-accent/80">
        Email: <span className="text-accent">Karthiabd1717@gmail.com</span>
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-6 mt-8">

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/karthickk2004/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 text-white transition-all duration-300 rounded-lg shadow-md bg-primary hover:bg-highlight hover:text-background"
        >
          LinkedIn
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/Karthick1717/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 transition-all duration-300 border rounded-lg border-accent/30 text-accent hover:border-primary hover:text-primary"
        >
          GitHub
        </a>

      </div>

    </section>
  )
}

export default Contact