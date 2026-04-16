import { useState, useEffect } from "react"

function Hero() {

  const texts = [
    "I am K.Karthick",
    "Full Stack Developer",
    "Java Developer"
  ]

  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {

    const typingSpeed = 80
    const pauseTime = 1200

    let timeout

    if (charIndex < texts[textIndex].length) {

      timeout = setTimeout(() => {
        setDisplayedText(prev => prev + texts[textIndex][charIndex])
        setCharIndex(charIndex + 1)
      }, typingSpeed)

    } else {

      timeout = setTimeout(() => {
        setDisplayedText("")
        setCharIndex(0)
        setTextIndex((textIndex + 1) % texts.length)
      }, pauseTime)

    }

    return () => clearTimeout(timeout)

  }, [charIndex, textIndex])


  return (

    <section
      id="home"
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-background"
    >

      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-primary h-[80px]">

        {displayedText}
        <span className="animate-pulse text-highlight">|</span>

      </h1>

      {/* Subtext */}
      <p className="max-w-xl mt-6 text-lg text-accent/80">
        I build scalable web applications using modern technologies like
        Java, React, Node.js and MongoDB.
      </p>

      {/* Buttons */}
      <div className="flex gap-6 mt-10">

        <a
          href="#projects"
          className="px-6 py-3 text-white transition-all duration-300 rounded-lg shadow-md bg-primary hover:bg-highlight hover:text-background"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="px-6 py-3 transition-all duration-300 border rounded-lg border-accent/30 text-accent hover:border-primary hover:text-primary"
        >
          Contact Me
        </a>

      </div>

    </section>

  )
}

export default Hero