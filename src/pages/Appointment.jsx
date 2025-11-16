// src/pages/Appointment.jsx
import React from 'react';
import AppointmentForm from '../components/AppointmentForm';

function Appointment() {
  return (
    <div style={{paddingTop: '40px'}}>
      {/* El componente AppointmentForm ya tiene su propio fondo y padding */}
      <AppointmentForm />
    </div>
  );
}

export default Appointment;