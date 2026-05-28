function PostProperty() {
  return (
    <div className="bg-slate-100 min-h-screen py-20">

      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <h1 className="text-5xl font-bold text-slate-900">
            Post Your Property
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            List your land, apartment, rental or commercial property easily.
          </p>

        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-sm p-10">

          <div className="grid md:grid-cols-2 gap-8">

            {/* Property Title */}
            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Property Title
              </label>

              <input
                type="text"
                placeholder="Luxury Villa..."
                className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Property Type
              </label>

              <select className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500">

                <option>Choose Type</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Office</option>
                <option>Land</option>
                <option>Rental</option>

              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Location
              </label>

              <input
                type="text"
                placeholder="Mumbai..."
                className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Price
              </label>

              <input
                type="text"
                placeholder="₹85 Lakhs"
                className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

          </div>

          {/* Description */}
          <div className="mt-8">

            <label className="block mb-3 font-medium text-slate-700">
              Description
            </label>

            <textarea
              rows="6"
              placeholder="Write property details..."
              className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

          </div>

          {/* Upload Box */}
          <div className="mt-8">

            <label className="block mb-3 font-medium text-slate-700">
              Upload Images
            </label>

            <div className="border-2 border-dashed border-gray-300 rounded-3xl p-12 text-center bg-slate-50">

              <h3 className="text-2xl font-semibold text-slate-800">
                Drag & Drop Images
              </h3>

              <p className="text-gray-500 mt-3">
                Upload property photos here
              </p>

              <button className="mt-6 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl transition">

                Choose Files

              </button>

            </div>

          </div>

          {/* Seller Details */}
          <div className="mt-8 grid md:grid-cols-2 gap-8">

            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Seller Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-3 font-medium text-slate-700">
                Phone Number
              </label>

              <input
                type="text"
                placeholder="+91 9876543210"
                className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

          </div>

          {/* Submit */}
          <button className="w-full mt-10 bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl text-lg font-semibold transition hover:scale-[1.01]">

            Submit Property

          </button>

        </div>

      </div>

    </div>
  )
}

export default PostProperty