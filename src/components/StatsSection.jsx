function StatsSection() {
  return (
    <section className="py-20 bg-slate-900">

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10 text-center">

          <div>
            <h2 className="text-5xl font-bold text-green-500">
              1200+
            </h2>

            <p className="text-gray-300 mt-4 text-lg">
              Properties Listed
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-green-500">
              800+
            </h2>

            <p className="text-gray-300 mt-4 text-lg">
              Happy Clients
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-green-500">
              150+
            </h2>

            <p className="text-gray-300 mt-4 text-lg">
              Verified Agents
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-bold text-green-500">
              20+
            </h2>

            <p className="text-gray-300 mt-4 text-lg">
              Cities Covered
            </p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default StatsSection