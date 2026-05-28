import { Link } from "react-router-dom"
function PropertyCard({ property }) {
  return (
   <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-3">

      {/* Image */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <img
          src={property.image}
          alt={property.title}
         className="h-64 w-full object-cover group-hover:scale-110 transition duration-700"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium">
          {property.type}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        <h2 className="text-2xl font-semibold text-slate-800">
          {property.title}
        </h2>

        <p className="text-gray-500 mt-2">
          {property.location}
        </p>

        <div className="flex items-center justify-between mt-6">

          <h3 className="text-green-600 text-2xl font-bold">
            {property.price}
          </h3>

         <Link to="/property">
  <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl transition">
    View Details
  </button>
</Link>

        </div>

      </div>
    </div>
  )
}

export default PropertyCard