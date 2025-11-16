import React from 'react';
import Hero from '../components/Hero';
import TreatmentList from '../components/TreatmentList';
import DoctorProfiles from '../components/DoctorProfiles';
import Testimonials from '../components/Testimonials';
import AppointmentForm from '../components/AppointmentForm'; // <-- 1. Importa el componente

function Home() {
  return (
    <>
      <Hero />
      <TreatmentList />
      <DoctorProfiles />
      <Testimonials />
      <AppointmentForm />
    </>
  );
}

export default Home;