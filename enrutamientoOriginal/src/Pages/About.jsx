import React from 'react'
import "./About.css";

const About = () => {
  return (
<div className='contenedor-div'>
      <h1 className='titulo'>Nuestra Herencia</h1>
      <p className='descripcion'>
        En <strong>SportWear</strong>, no solo fabricamos ropa; creamos las herramientas 
        para que los atletas superen sus propios límites. Nacimos en las pistas y 
        evolucionamos en la ciudad.
      </p>

      <div className='seccion-historia'>
        <h2 className='subtitulo-about'>Innovación Sin Límites</h2>
        <p className='parrafo-texto'>
          Desde nuestro inicio en 2026, hemos fusionado la ingeniería textil con el 
          diseño vanguardista. Cada costura está pensada para ofrecer aerodinámica, 
          confort y una durabilidad extrema bajo cualquier condición climática.
        </p>
      </div>

      <div className='mision'>
        <h3>Nuestra Misión</h3>
        <p>
          "Equipar a la nueva generación de deportistas con tecnología de punta, 
          promoviendo un estilo de vida activo y sostenible a través de cada fibra."
        </p>
      </div>

      <div className='valores-grid'>
        <div className='valor-item'>
          <h4>Rendimiento</h4>
          <p>Diseño basado en datos para máxima eficiencia.</p>
        </div>
        <div className='valor-item'>
          <h4>Pasión</h4>
          <p>Comprometidos con el espíritu del juego.</p>
        </div>
      </div>
    </div>
  )
}

export default About
