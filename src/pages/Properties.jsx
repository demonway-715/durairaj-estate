import properties from "../data/properties"
import PropertyCard from "../components/PropertyCard"

function Properties() {
  return (
    <div className="bg-slate-100 min-h-screen py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="mb-16">

          <h1 className="text-5xl font-bold text-slate-900">
            Explore Properties
          </h1>

          <p className="text-gray-500 text-lg mt-4">
            Browse premium houses, lands, rentals and office spaces.
          </p>

        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-3xl shadow-sm p-6 grid md:grid-cols-4 gap-4 mb-14">

          <input
            type="text"
            placeholder="Search location..."
            className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
          />

          <select className="border border-gray-200 rounded-xl px-4 py-3 outline-none">
            <option>Property Type</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Office</option>
            <option>Rental</option>
          </select>

          <select className="border border-gray-200 rounded-xl px-4 py-3 outline-none">
            <option>Budget</option>
            <option>₹10L - ₹50L</option>
            <option>₹50L - ₹1Cr</option>
            <option>₹1Cr+</option>
          </select>

          <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition">
            Search
          </button>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}

        </div>

      </div>

    </div>
  )
}

export default Properties