import React from 'react'
import "./Home.css"

const Home = () => {
  return (
  <div className='contenedor-div'>
      <h1 className='titulo-deportivo'>DOMINA EL JUEGO</h1>
      <p className='subtitulo'>
        Tu destino número uno para equipamiento de alto rendimiento. 
        Eleva tu nivel con la mejor tecnología en ropa deportiva.
      </p>
      
      <hr className='home-divider'/>
      
      <div className='info-adicional'>
        <p><strong>Nueva Colección 2026</strong> ya disponible</p>
        <p>Explora nuestra variedad de productos y únete a la comunidad SportWear.</p>
      </div>

      <button className='btn-explorar'>Ver Catálogo</button>
    </div>
  )
}

export default Home
