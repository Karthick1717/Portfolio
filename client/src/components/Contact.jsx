function Contact() {

  return (

    <section id="contact" className="py-20 text-center">

      <h2 className="text-3xl font-bold text-accent mb-6">
        Contact
      </h2>

      <p>Email: karthick@gmail.com</p>

      <div className="flex justify-center gap-6 mt-6">

        <button className="bg-accent text-primary px-6 py-3 rounded-lg hover:scale-105 transition">
          LinkedIn
        </button>

        <button className="border border-highlight px-6 py-3 rounded-lg hover:bg-highlight transition">
          GitHub
        </button>

      </div>

    </section>

  )
}

export default Contact