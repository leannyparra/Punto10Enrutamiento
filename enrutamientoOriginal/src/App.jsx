import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'

function App() {
  return (
    <>
      <Navbar /> {/* El Navbar siempre se queda fijo arriba */}
      
      <Routes>
        {/* Aquí es donde el contenido cambia según la URL */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App