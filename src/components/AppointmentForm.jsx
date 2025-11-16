// src/components/AppointmentForm.jsx
import React, { useState } from 'react'; // 1. Importamos useState
import styles from './AppointmentForm.module.css';

function AppointmentForm() {
  
  // 2. Creamos un "estado" para guardar los datos del formulario
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    message: ''
  });

  // 3. Esta función se llama CADA VEZ que el usuario escribe algo
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // 4. Esta función se llama al presionar "Enviar"
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // ¡Aquí cambiamos la lógica!
    // Reemplaza esto con el email real de la clínica
    const clinicEmail = 'citas@dentalcare.com'; 
    
    // Codificamos los datos para que funcionen bien en una URL
    const subject = encodeURIComponent(`Solicitud de Cita: ${formData.name}`);
    const body = encodeURIComponent(
`Hola DentalCare,

Quisiera solicitar una cita. Mis datos son:

Nombre: ${formData.name}
Email: ${formData.email}
Fecha deseada: ${formData.date}

Mensaje:
${formData.message}
`
    );

    // 5. Creamos y activamos el enlace mailto:
    const mailtoLink = `mailto:${clinicEmail}?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  };

  return (
    <section className={styles.formSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Agenda tu Cita Hoy</h2>
        <p className={styles.subtitle}>
          Completa el formulario y te contactaremos a la brevedad.
          (Esto abrirá tu cliente de correo).
        </p>

        {/* 6. Conectamos el <form> a la función handleSubmit */}
        <form className={styles.form} onSubmit={handleSubmit}>

          {/* Campo Nombre */}
          <div className={styles.formGroup}>
            <label htmlFor="name">Nombre Completo</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              className={styles.formInput}
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>

          {/* Campo Email */}
          <div className={styles.formGroup}>
            <label htmlFor="email">Tu Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              className={styles.formInput}
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          {/* Campo Fecha (Ocupa 2 columnas) */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="date">Fecha de Preferencia</label>
            <input 
              type="date" 
              id="date" 
              name="date"
              className={styles.formInput}
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* Campo Mensaje (Ocupa 2 columnas) */}
          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="message">¿Qué tratamiento te interesa?</label>
            <textarea 
              id="message" 
              name="message"
              rows="4"
              className={styles.formTextarea}
              value={formData.message}
              onChange={handleChange}
              placeholder="Ej: Limpieza, Blanqueamiento, consulta para mi hijo, etc."
            ></textarea>
          </div>
          
          <button type="submit" className={styles.submitButton}>
            Solicitar Cita por Email
          </button>
        </form>
      </div>

      {/* ¡El arte ASCII que pediste! Elegí este archivo 
        porque es la "acción" principal del sitio.
      */}
      <pre style={{textAlign: 'center', color: '#777', marginTop: '40px', fontSize: '0.8rem'}}>
{`
      ‌,  ‌ ̄ ̄ ̄ ヽ◜  𐙚　◝ ‌ ‌  ̷   ̄ ̄ ̄ ヽ
        ‌( ‌ ̄ ̄  ,　　　　　　‌ ‌ ‌  ̄ ̄  ‌‌ )
        ヽ/ ‌　　 ‌　　　 ‌　　ｲ　 ♪
        　|‌　̥𓏼  ᵒ̴̷͈ 　 ·̮ 　ᵒ̴̷͈  ̥ 𓏼 　‌‌ |
        　丶 ‌ ‌　 　 　 　 ‌　_ ´
        　   /  ‌︶︶  l͟͟͞·l   ︶︶‌ 
`}
      </pre>

    </section>
  );
}

export default AppointmentForm;