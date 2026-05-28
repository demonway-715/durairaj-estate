import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import PropertyDetails from "./pages/PropertyDetails"
import Properties from "./pages/Properties"
import PostProperty from "./pages/PostProperty"

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
  path="/property"
  element={<PropertyDetails />}
/>
        <Route
  path="/post-property"
  element={<PostProperty />}
/>

        <Route path="/" element={<Home />} />

       <Route
  path="/properties"
  element={<Properties />}
/>

      </Routes>

      <Footer />
    </>
  )
}

export default App