function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Logo */}
          <div>

            <h1 className="text-3xl font-bold">
              Durai raj<span className="text-green-500">Estate</span>
            </h1>

            <p className="text-gray-400 mt-6 leading-7">
              Discover premium houses, lands, rental spaces and commercial
              properties with trusted listings and easy browsing experience.
            </p>

          </div>

          {/* Links */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="hover:text-green-500 cursor-pointer transition">
                Home
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                Properties
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                About
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                Contact
              </li>

            </ul>

          </div>

          {/* Categories */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li className="hover:text-green-500 cursor-pointer transition">
                Apartments
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                Lands
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                Offices
              </li>

              <li className="hover:text-green-500 cursor-pointer transition">
                Rentals
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Contact
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                Trichy, Tamil nadu
              </li>

              <li>
                +91 95856 87243
              </li>

              <li>
                contact Mr. Durai Raj
              </li>

            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-gray-500">

          © 2026 Durai raj Estate. All Rights Reserved.

        </div>

      </div>

    </footer>
  )
}

export default Footer