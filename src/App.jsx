import Navbar from "./components/Navbar"
import Part2 from "./components/Part2"
import Part3 from "./components/Part3"
import Part4 from "./components/Part4"
import Part5 from "./components/Part5"
import Results from './components/Results';
import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Navbar />} />
      <Route path="/part2" element={<Part2 />} />
      <Route path="/part3" element={<Part3 />} />
      <Route path="/part4" element={<Part4 />} />
      <Route path="/part5" element={<Part5 />} />
      <Route path="/results" element={<Results />} />
    </Routes>
    </>
  )
}

export default App
