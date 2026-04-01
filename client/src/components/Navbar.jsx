import { useState } from "react"
import { HiMenuAlt3, HiX } from "react-icons/hi"

function Navbar(){

const [menu,setMenu]=useState(false)

const links=[
{name:"Home",link:"#home"},
{name:"About",link:"#about"},
{name:"Skills",link:"#skills"},
{name:"Projects",link:"#projects"},
{name:"Contact",link:"#contact"},
]

return(

<nav className="fixed w-full z-50 bg-primary/80 backdrop-blur-md border-b border-highlight">

<div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

{/* Logo */}

<h1 className="text-2xl font-bold text-accent hover:scale-110 transition cursor-pointer">
K.Karthick
</h1>


{/* Desktop Menu */}

<ul className="hidden md:flex gap-10 font-medium">

{links.map((item,index)=>(
<li key={index} className="relative group">

<a
href={item.link}
className="hover:text-accent transition"
>
{item.name}
</a>

<span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>

</li>
))}

</ul>


{/* Mobile Menu Button */}

<button
className="md:hidden text-2xl"
onClick={()=>setMenu(!menu)}
>
{menu ? <HiX/> : <HiMenuAlt3/>}
</button>

</div>


{/* Mobile Menu */}

<div className={`md:hidden bg-primary transition-all duration-500
${menu ? "max-h-96" : "max-h-0 overflow-hidden"}
`}>

<ul className="flex flex-col items-center gap-6 py-6">

{links.map((item,index)=>(
<li key={index}>

<a
href={item.link}
onClick={()=>setMenu(false)}
className="hover:text-accent transition"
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