import About from './components/About'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import AddCar from './pages/AddCar'
import Home from './pages/Home'
import Login from './pages/Login'
import { Route, Routes } from 'react-router-dom'
function App() {
 
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />     
      <Route path="/add-car" element={<AddCar />} />        
      <Route path="/contact" element={<Contact />} />     
      <Route path="/about" element={<About />} />     
      <Route path="/login" element={<Login />} />     
    </Routes>
    </>
  )
}

export default App
