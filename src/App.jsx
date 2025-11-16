import React from 'react';

import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Treatments from './pages/Treatments';
import Doctors from './pages/Doctors';
import Appointment from './pages/Appointment';

function App() {
  return (
    <> 
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/tratamientos" element={<Treatments />} />
          <Route path="/doctores" element={<Doctors />} />
          <Route path="/agendar-cita" element={<Appointment />} />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;