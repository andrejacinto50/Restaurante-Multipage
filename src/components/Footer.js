import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>Sabor Nobre</h3>
          <p>
            Modelo de site premium para restaurantes que querem transmitir mais valor
            e facilitar reservas.
          </p>
        </div>

        <div>
          <h4>Navegação</h4>
          <div className="footer-links">
            <NavLink to="/">Início</NavLink>
            <NavLink to="/cardapio">Cardápio</NavLink>
            <NavLink to="/sobre">Sobre</NavLink>
            <NavLink to="/galeria">Galeria</NavLink>
            <NavLink to="/reservas">Reservas</NavLink>
          </div>
        </div>

        <div>
          <h4>Contato</h4>
          <p>Rua das Palmeiras, 250 - Centro</p>
          <p>(48) 991087702</p>
          <p>Terça a domingo • 18h às 23h</p>
        </div>
      </div>
      <p className="footer-copy">© 2026 Sabor Nobre • Projeto demonstrativo para portfólio.</p>
    </footer>
  );
}
