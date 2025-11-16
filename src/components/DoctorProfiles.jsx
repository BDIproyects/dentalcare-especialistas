// src/components/DoctorProfiles.jsx
import React from 'react';
import styles from './DoctorProfiles.module.css'; // 1. Importa los estilos

// 2. Datos de ejemplo para los doctores
const doctorsData = [
  {
    name: 'Dra. Ana Gutiérrez',
    specialty: 'Ortodoncia y Estética Dental',
    imageUrl: 'https://img.freepik.com/foto-gratis/estilo-vida-emociones-gente-concepto-casual-confiado-agradable-sonriente-mujer-asiatica-brazos-cruzados-pecho-seguro-listo-ayudar-escuchando-companeros-trabajo-participando-conversacion_1258-59335.jpg?semt=ais_incoming&w=740&q=80'
  },
  {
    name: 'Dr. Carlos Mendoza',
    specialty: 'Endodoncia e Implantes',
    imageUrl: 'https://img.freepik.com/foto-gratis/joven-hombre-barbudo-camisa-rayas_273609-5677.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    name: 'Dra. Sofía Torres',
    specialty: 'Odontopediatría',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29uYXxlbnwwfHwwfHx8MA%3D%3D'
  },
];

function DoctorProfiles() {
  return (
    // 3. Contenedor principal de la sección
    <section className={styles.profilesSection}>
      <div className={styles.container}>
        
        <h2 className={styles.title}>Conoce a Nuestros Especialistas</h2>

        {/* 4. La cuadrícula de doctores */}
        <div className={styles.grid}>
          
          {/* 5. Mapeamos los datos para crear cada tarjeta */}
          {doctorsData.map((doctor, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={doctor.imageUrl} alt={`Foto de ${doctor.name}`} />
              </div>
              <h3>{doctor.name}</h3>
              <p>{doctor.specialty}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default DoctorProfiles;