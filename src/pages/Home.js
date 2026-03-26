import React from 'react';
import { NavLink } from 'react-router-dom';
import risoto from '../assets/risoto.jpg'
import file from '../assets/fileaomolho.webp'
import sobremessa from '../assets/sobremessaespecial.webp'

const highlights = [
  'Ingredientes selecionados',
  'Ambiente sofisticado',
  'Atendimento acolhedor',
];

const featured = [
  {
    title: "Risoto da Casa",
    text: "Cremoso, elegante e finalizado com toque autoral.",
    image: risoto
  },
  {
    title: "Filé ao Molho Especial",
    text: "Corte nobre com preparo preciso e apresentação refinada.",
    image: file
  },
  {
    title: "Sobremesas Exclusivas",
    text: "Encerramento perfeito para uma experiência memorável.",
    image: sobremessa
  }
];

export default function Home() {
  return (
    <>
      <section className="hero hero-restaurant">
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="kicker">Experiência gastronômica</span>
          <h1>Sabor, elegância e presença em cada detalhe.</h1>
          <p>
            Um modelo de site premium para restaurantes que querem transmitir mais valor,
            destacar o cardápio e receber reservas com facilidade.
          </p>
          <div className="hero-actions">
            <NavLink to="/cardapio" className="btn btn-primary">Ver cardápio</NavLink>
            <NavLink to="/reservas" className="btn btn-secondary">Reservar mesa</NavLink>
          </div>
        </div>
      </section>

      <section className="container section-grid intro-grid">
        <div>
          <span className="section-kicker">Por que esse modelo vende bem</span>
          <h2>Mais que um site bonito: uma apresentação que valoriza o restaurante.</h2>
          <p className="section-copy">
            O objetivo desse projeto é mostrar como um restaurante pode unir imagem,
            cardápio, galeria e reservas em uma estrutura completa, moderna e pronta para impressionar clientes.
          </p>
        </div>
        <div className="stat-card">
          {highlights.map((item) => (
            <div key={item} className="stat-line">✓ {item}</div>
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-header">
          <span className="section-kicker">Destaques</span>
          <h2>Pratos e experiências em evidência</h2>
        </div>

        <div className="card-grid three-cols">
          {featured.map((item) => (
            <article key={item.title} className="feature-card">
<img src={item.image} alt={item.title} className="feature-image" />
              <div className="feature-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <span className="section-kicker">Reserva rápida</span>
            <h2>Transforme visitantes em reservas com um site profissional.</h2>
          </div>
          <NavLink to="/reservas" className="btn btn-primary">Quero esse modelo</NavLink>
        </div>
      </section>
    </>
  );
}
