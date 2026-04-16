import { useState } from "react"
import axios from "axios"

function Contact() {

  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const sendEmail = async (e) => {
    e.preventDefault()

    setLoading(true)

    try {

      const response = await axios.post(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          service_id: "service_h6ewjt5",
          template_id: "template_iez0f5m",
          user_id: "6q7A4DAVahu1UWSSu",
          template_params: {
            name: formData.name,
            email: formData.email,
            message: formData.message
          }
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      )

      console.log("EmailJS Response:", response.data)

      alert("Message sent successfully!")

      setFormData({
        name: "",
        email: "",
        message: ""
      })

      setShowForm(false)

    } catch (error) {

      console.error("EmailJS Error:", error.response?.data || error)

      alert("Failed to send message")

    } finally {

      setLoading(false)

    }
  }

  return (
    <section id="contact" className="px-6 py-20 text-center bg-background">

      <h2 className="mb-4 text-3xl font-bold text-primary">
        Contact
      </h2>

      <p className="mb-8 text-accent/80">
        Email: <span className="text-accent">Karthiabd1717@gmail.com</span>
      </p>

      {/* Buttons */}
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

        <a
          href="https://www.linkedin.com/in/karthickk2004/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 text-white transition-all rounded-lg shadow-md w-44 bg-primary hover:bg-highlight hover:text-background"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/Karthick1717/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 transition-all border rounded-lg w-44 border-accent/30 text-accent hover:border-primary hover:text-primary"
        >
          GitHub
        </a>

        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 text-white transition-all rounded-lg shadow-md w-44 bg-primary hover:bg-highlight hover:text-background"
        >
          Send Email
        </button>

      </div>

      {/* Popup Form */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/60">

          <div className="w-full max-w-md p-6 rounded-lg shadow-lg bg-background">

            <h3 className="mb-5 text-xl font-bold text-primary">
              Send Message
            </h3>

            <form onSubmit={sendEmail} className="flex flex-col gap-4">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg border-accent/30 focus:outline-none focus:border-primary"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg border-accent/30 focus:outline-none focus:border-primary"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="p-3 border rounded-lg border-accent/30 focus:outline-none focus:border-primary"
              />

              <div className="flex gap-3 mt-2">

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 text-white rounded-lg bg-primary hover:bg-highlight"
                >
                  {loading ? "Sending..." : "Send"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 border rounded-lg border-accent/30 text-accent hover:border-primary hover:text-primary"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </section>
  )
}

export default Contact  