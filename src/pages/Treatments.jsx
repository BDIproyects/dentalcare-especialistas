// src/pages/Treatments.jsx
import React from 'react';
import TreatmentList from '../components/TreatmentList';

function Treatments() {
  return (
    <div className="main-container" style={{padding: '40px 0'}}>
      
      <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Nuestros Tratamientos</h1>
      
      <p style={{textAlign: 'center', marginBottom: '30px'}}>
        Ofrecemos una gama completa de servicios para cuidar tu salud dental.
      </p>
      
      <TreatmentList />
    </div>
  );
}

export default Treatments;