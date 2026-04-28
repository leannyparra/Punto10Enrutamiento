import React from 'react'
import { Link } from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
  return (
  <nav className="navbar">
    <div className="navbar-logo">
        <h2>SportWear</h2>
    </div>

    <div className="navbar-links">
        <Link to="/" className="nav-item">Inicio</Link>
        <Link to="/about" className="nav-item">Nosotros</Link>
    </div>
    </nav>
  )
}

export default Navbar
