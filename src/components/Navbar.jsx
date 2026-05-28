import { Link } from "react-router-dom"
function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-slate-900">
          Durairaj<span className="text-green-600">Estate</span>
        </h1>

        

        {/* Menu */}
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

        {/* Button */}
        <Link to="/post-property">
  <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-medium transition">
    Post Property
  </button>
</Link>

      </div>
    </nav>
  )
}

export default Navbar