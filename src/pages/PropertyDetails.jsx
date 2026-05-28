function PropertyDetails() {
  return (
    <div className="bg-slate-100 min-h-screen py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14">

          {/* LEFT SIDE */}
          <div>

            {/* Main Image */}
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="w-full h-[500px] object-cover rounded-3xl shadow-lg"
            />

            {/* Gallery */}
            <div className="grid grid-cols-3 gap-4 mt-6">

              <img
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop"
                className="rounded-2xl h-32 w-full object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop"
                className="rounded-2xl h-32 w-full object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop"
                className="rounded-2xl h-32 w-full object-cover"
              />

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>

            <span className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-medium">
              Premium Property
            </span>

            <h1 className="text-5xl font-bold text-slate-900 mt-6">
              Luxury Family House
            </h1>

            <p className="text-gray-500 text-lg mt-4">
              Mumbai, India
            </p>

            <h2 className="text-green-600 text-5xl font-bold mt-8">
              ₹85 Lakhs
            </h2>

            {/* Details */}
            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-gray-500">
                  Bedrooms
                </h3>

                <p className="text-2xl font-bold mt-2">
                  4
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-gray-500">
                  Bathrooms
                </h3>

                <p className="text-2xl font-bold mt-2">
                  3
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-gray-500">
                  Area
                </h3>

                <p className="text-2xl font-bold mt-2">
                  2400 sqft
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-gray-500">
                  Parking
                </h3>

                <p className="text-2xl font-bold mt-2">
                  Available
                </p>
              </div>

            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl p-8 mt-10 shadow-sm">

              <h3 className="text-2xl font-semibold text-slate-900">
                Description
              </h3>

              <p className="text-gray-500 leading-8 mt-4">
                Beautiful modern luxury property located in a prime residential
                area with spacious rooms, parking, security and premium
                amenities suitable for family living.
              </p>

            </div>

            {/* Contact */}
            <div className="bg-white rounded-3xl p-8 mt-10 shadow-sm">

              <h3 className="text-2xl font-semibold text-slate-900">
                Seller Details
              </h3>

              <p className="text-gray-500 mt-4">
                Seller contact information is hidden.
              </p>

              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl mt-6 font-semibold transition">
                Contact Admin
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default PropertyDetails