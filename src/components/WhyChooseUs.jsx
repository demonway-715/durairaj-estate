import { ShieldCheck, Building2, BadgeCheck } from "lucide-react"

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-slate-900">
            Why Choose Us
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            We help people find trusted and verified properties with ease.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-slate-50 rounded-3xl p-10 shadow-sm hover:shadow-xl transition duration-300">

            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-green-600" size={32} />
            </div>

            <h3 className="text-2xl font-semibold mt-8 text-slate-900">
              Trusted Properties
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Explore verified lands, apartments, offices and rental properties
              listed by genuine owners and agents.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-slate-50 rounded-3xl p-10 shadow-sm hover:shadow-xl transition duration-300">

            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center">
              <Building2 className="text-blue-600" size={32} />
            </div>

            <h3 className="text-2xl font-semibold mt-8 text-slate-900">
              Wide Property Range
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Browse luxury houses, commercial shops, office spaces, lands and
              rental apartments in one place.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-slate-50 rounded-3xl p-10 shadow-sm hover:shadow-xl transition duration-300">

            <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center">
              <BadgeCheck className="text-orange-500" size={32} />
            </div>

            <h3 className="text-2xl font-semibold mt-8 text-slate-900">
              Easy & Secure
            </h3>

            <p className="text-gray-500 mt-4 leading-7">
              Our platform makes searching and posting properties simple,
              fast and user friendly.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default WhyChooseUs