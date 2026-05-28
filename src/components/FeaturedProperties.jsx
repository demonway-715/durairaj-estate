import properties from "../data/properties"
import PropertyCard from "./PropertyCard"

function FeaturedProperties() {
  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-slate-900">
            Featured Properties
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Explore our handpicked premium properties available for you.
          </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default FeaturedProperties