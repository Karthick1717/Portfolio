import { useState } from "react"
import { HiMenuAlt3, HiX, HiCode } from "react-icons/hi"

function Navbar() {

  const [menu, setMenu] = useState(false)

  const links = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ]

  return (

    <nav className="fixed z-50 w-full border-b bg-background/80 backdrop-blur-md border-accent/20">

      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">

        {/* Logo (Developer Icon) */}
        <div className="text-3xl transition duration-300 cursor-pointer text-primary hover:text-highlight">
          <HiCode className="transition-transform duration-300 hover:rotate-12" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden gap-10 font-medium md:flex text-accent">

          {links.map((item, index) => (
            <li key={index} className="relative group">

              <a
                href={item.link}
                className="transition duration-300 hover:text-primary"
              >
                {item.name}
              </a>

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>

            </li>
          ))}

        </ul>

        {/* Mobile Menu Button */}
        <button
          className="text-2xl md:hidden text-accent"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-background transition-all duration-500 overflow-hidden
        ${menu ? "max-h-96 py-6" : "max-h-0"}
      `}>

        <ul className="flex flex-col items-center gap-6 text-accent">

          {links.map((item, index) => (
            <li key={index}>

              <a
                href={item.link}
                onClick={() => setMenu(false)}
                className="transition duration-300 hover:text-primary"
              >
                {item.name}
              </a>

            </li>
          ))}

        </ul>

      </div>

    </nav>

  )
}

export default Navbar