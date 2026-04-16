import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeMenuOnResize = () => {
      if (window.innerWidth > 900) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', closeMenuOnResize);
    return () => window.removeEventListener('resize', closeMenuOnResize);
  }, []);

  const handleCloseMenu = () => {
    setOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="brand-block">
          <div className="brand-mark">SN</div>

          <div className="brand-text">
            <span className="brand-kicker">Restaurante Premium</span>
            <NavLink to="/" className="brand-name" onClick={handleCloseMenu}>
              Sabor Nobre
            </NavLink>
          </div>
        </div>

        <button
          className={`menu-toggle ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="site-menu"
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="site-menu" className={`nav ${open ? 'open' : ''}`}>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end onClick={handleCloseMenu}>
                Início
              </NavLink>
            </li>
            <li>
              <NavLink to="/cardapio" onClick={handleCloseMenu}>
                Cardápio
              </NavLink>
            </li>
            <li>
              <NavLink to="/sobre" onClick={handleCloseMenu}>
                Sobre
              </NavLink>
            </li>
            <li>
              <NavLink to="/galeria" onClick={handleCloseMenu}>
                Galeria
              </NavLink>
            </li>
            <li className="mobile-only">
              <NavLink to="/reservas" onClick={handleCloseMenu}>
                Reservas
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-cta">
          <NavLink to="/reservas" className="btn btn-primary">
            Reservar mesa
          </NavLink>
        </div>
      </div>
    </header>
  );
}