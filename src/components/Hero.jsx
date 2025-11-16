// src/components/Hero.jsx
import React from 'react';
import styles from './Hero.module.css'; // 1. Importamos los estilos

function Hero() {
  return (
    // 2. Usamos la clase .hero como contenedor principal
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        {/* 3. Título claro y conciso */}
        <h1 className={styles.heroTitle}>
          Cuidamos tu sonrisa para que brilles
        </h1>
        
        {/* 4. Texto de apoyo amigable */}
        <p className={styles.heroSubtitle}>
          El equipo de especialistas #1 en salud dental para toda la familia.
        </p>

        {/* 5. Botón de llamado a la acción */}
        <button className={styles.ctaButton}>
          Agendar una Cita
        </button>
      </div>
    </section>
  );
}

export default Hero;