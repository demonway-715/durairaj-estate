import { useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold text-slate-900">
            Estate<span className="text-green-600">Hub</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-slate-700 font-medium">

          <Link to="/">
            <li className="hover:text-green-600 cursor-pointer transition">
              Home
            </li>
          </Link>

          <Link to="/properties">
            <li className="hover:text-green-600 cursor-pointer transition">
              Properties
            </li>
          </Link>

          <li className="hover:text-green-600 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-green-600 cursor-pointer transition">
            Contact
          </li>

        </ul>

        {/* Desktop Button */}
        <Link to="/post-property">
          <button className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-medium transition">

            Post Property

          </button>
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
        >

          {menuOpen ? <X size={30} /> : <Menu size={30} />}

        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-6 space-y-6">

          <Link to="/">
            <p className="font-medium text-slate-700">
              Home
            </p>
          </Link>

          <Link to="/properties">
            <p className="font-medium text-slate-700">
              Properties
            </p>
          </Link>

          <p className="font-medium text-slate-700">
            About
          </p>

          <p className="font-medium text-slate-700">
            Contact
          </p>

          <Link to="/post-property">
            <button className="w-full bg-green-600 text-white py-3 rounded-xl">

              Post Property

            </button>
          </Link>

        </div>

      )}

    </nav>
  )
}

export default Navbar