function Hero() {
  return (
    <section
      className="relative h-[90vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center px-6">

        <div className="max-w-4xl">

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Find Your Dream
            <span className="text-green-500"> Property</span>
          </h1>

          <p className="text-gray-200 mt-6 text-lg md:text-xl">
            Explore lands, apartments, offices, rentals and premium properties
            near your location.
          </p>

          {/* Search Box */}
          <div className="bg-white mt-10 p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4">

            <input
              type="text"
              placeholder="Search by city or property..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none"
            />

            <select className="border border-gray-200 rounded-xl px-4 py-3 outline-none">
              <option>Property Type</option>
              <option>House</option>
              <option>Land</option>
              <option>Office</option>
              <option>Rental</option>
            </select>

            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition">
              Search
            </button>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero