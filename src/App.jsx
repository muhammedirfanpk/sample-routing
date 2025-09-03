import { Routes,Route } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import NotFound from "./pages/NoteFound"
import Footer from "./Components/Footer"

const App = () => {
  return (
    <div className="bg-gray-900">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="*" element={<NotFound />} />
       </Routes>
       <Footer/>
    </div>
  )
}

export default App
