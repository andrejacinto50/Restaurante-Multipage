import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand-block">
        <span className="brand-mark">SN</span>
        <div>
          <p className="brand-kicker">Restaurante Premium</p>
          <NavLink to="/" className="brand-name">
            Sabor Nobre
          </NavLink>
        </div>
      </div>

      <nav>
        <ul className="nav-links">
          <li><NavLink to="/">Início</NavLink></li>
          <li><NavLink to="/cardapio">Cardápio</NavLink></li>
          <li><NavLink to="/sobre">Sobre</NavLink></li>
          <li><NavLink to="/galeria">Galeria</NavLink></li>
          <li><NavLink to="/reservas">Reservas</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
