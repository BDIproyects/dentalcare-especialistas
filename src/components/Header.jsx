// src/components/Header.jsx

import React from 'react';
import styles from './Header.module.css'; 

// 1. Importa Link
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <div className={styles.logo}>
          <Link to="/">
            <h2>DentalCare</h2>
          </Link>
        </div>

        <nav className={styles.nav}>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/tratamientos">Tratamientos</Link></li>
            <li><Link to="/doctores">Doctores</Link></li>
            <li><Link to="/agendar-cita">Agendar Cita</Link></li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Header;