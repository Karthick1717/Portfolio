import resume from "../assets/Resume.pdf"
function Resume() {
  return (
    <section id="resume" className="py-20 text-center bg-background">

      {/* Heading */}
      <h2 className="mb-6 text-3xl font-bold text-primary">
        Resume
      </h2>

      {/* Description */}
      <p className="max-w-xl mx-auto text-accent/80">
        You can view or download my resume to learn more about my
        skills, education, and experience as a Full Stack Developer.
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-6 mt-8">

        {/* View Resume */}
        <a
          href="https://drive.google.com/file/d/1Fv-r5f3GyLKujbjDKfCtEITi3QcPd4Cv/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 text-white transition-all duration-300 rounded-lg shadow-md bg-primary hover:bg-highlight hover:text-background"
        >
          View Resume
        </a>

        {/* Download Resume */}
        <a
          href={resume}
          download
          className="px-6 py-3 transition-all duration-300 border rounded-lg border-accent/30 text-accent hover:border-primary hover:text-primary"
        >
          Download Resume
        </a>

      </div>

    </section>
  )
}

export default Resume