// src/pages/Treatments.jsx
import React from 'react';
import TreatmentList from '../components/TreatmentList';

function Treatments() {
  return (
    // Usamos la clase global para centrar el contenido
    <div className="main-container" style={{padding: '40px 0'}}>
      
      {/* CORRECCIÓN: Faltaba una '}' aquí al final del style */}
      <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Nuestros Tratamientos</h1>
      
      {/* CORRECCIÓN: Faltaba una '}' aquí también */}
      <p style={{textAlign: 'center', marginBottom: '30px'}}>
        Ofrecemos una gama completa de servicios para cuidar tu salud dental.
      </p>
      
      {/* ¡Reutilizamos el componente! */}
      <TreatmentList />
    </div>
  );
}

export default Treatments;