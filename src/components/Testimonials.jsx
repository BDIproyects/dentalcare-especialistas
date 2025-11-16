// src/components/Testimonials.jsx
import React from 'react';
import styles from './Testimonials.module.css'; // 1. Importa los estilos

// 2. Datos de ejemplo. Más adelante, esto vendrá de Firebase.
const testimonialsData = [
  {
    quote: "El trato fue increíble. Tenía mucho miedo de ir al dentista y el Dr. Mendoza y su equipo me hicieron sentir segura. ¡El resultado fue perfecto!",
    author: "— María López",
    rating: 5
  },
  {
    quote: "Traje a mis dos hijos para ortodoncia con la Dra. Gutiérrez. Es maravillosa con los niños y el consultorio es muy amigable. ¡Recomendadísimo!",
    author: "— Javier Fernández",
    rating: 5
  },
  {
    quote: "Me hice un blanqueamiento y una limpieza. El personal es muy profesional y las instalaciones son de primera. Se nota la calidad.",
    author: "— Laura Sánchez",
    rating: 5
  },
];

// Función simple para renderizar estrellas
const renderStars = (rating) => {
  let stars = '';
  for (let i = 0; i < rating; i++) {
    stars += '⭐'; // Añadimos el emoji de estrella
  }
  return stars;
};

function Testimonials() {
  return (
    // 3. Contenedor principal de la sección
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        
        <h2 className={styles.title}>Lo Que Opinan Nuestros Pacientes</h2>

        {/* 4. La cuadrícula de testimonios */}
        <div className={styles.grid}>
          
          {/* 5. Mapeamos los datos para crear cada tarjeta */}
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className={styles.card}>
              <div>
                <div className={styles.rating}>
                  {renderStars(testimonial.rating)}
                </div>
                <p className={styles.quote}>{testimonial.quote}</p>
              </div>
              <p className={styles.author}>{testimonial.author}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials;