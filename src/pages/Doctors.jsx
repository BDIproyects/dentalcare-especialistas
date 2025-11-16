// src/pages/Doctors.jsx
import React from 'react';
import DoctorProfiles from '../components/DoctorProfiles';

function Doctors() {
  return (
    <div style={{padding: '40px 0'}}>
      {/* El componente DoctorProfiles ya tiene su propio título y contenedor */}
      <DoctorProfiles />
    </div>
  );
}

export default Doctors;