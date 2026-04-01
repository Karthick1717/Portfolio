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

        if (textIndex === texts.length - 1) {
          setTextIndex(0)   // restart from first text
        } else {
          setTextIndex(textIndex + 1)
        }

      }, pauseTime)

    }

    return () => clearTimeout(timeout)

  }, [charIndex, textIndex])



  return (

    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >

      <h1 className="text-5xl md:text-6xl font-bold text-accent h-[80px]">

        {displayedText}
        <span className="animate-pulse">|</span>

      </h1>

      <p className="mt-6 max-w-xl text-lg">
        I build scalable web applications using modern technologies like
        Java, React, Node.js and MongoDB.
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