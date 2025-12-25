import { Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import AddProduct from "./Pages/AddProduct"
import Navbar from "./components/Navbar"

function App(){
  return(
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/add" element={<AddProduct />}></Route>
    </Routes>
    </>
  )
}

export default App