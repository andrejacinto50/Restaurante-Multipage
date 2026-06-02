import React from 'react';
import { NavLink } from 'react-router-dom';
import risoto from '../assets/risoto.jpg';
import file from '../assets/fileaomolho.webp';
import sobremessa from '../assets/sobremessaespecial.webp';

const highlights = [
  'Ingredientes selecionados com atenção aos detalhes',
  'Ambiente sofisticado para ocasiões especiais',
  'Atendimento acolhedor e experiência memorável',
];

const featured = [
  {
    title: 'Risoto da Casa',
    text: 'Cremoso, elegante e finalizado com um toque autoral que valoriza cada ingrediente.',
    image: risoto,
  },
  {
    title: 'Filé ao Molho Especial',
    text: 'Corte nobre, preparo preciso e uma apresentação pensada para impressionar.',
    image: file,
  },
  {
    title: 'Sobremesas Exclusivas',
    text: 'Uma finalização delicada e marcante para encerrar a experiência com sofisticação.',
    image: sobremessa,
  },
];

export default function Home() {
  return (
    <>
      <section className="hero hero-restaurant">
  <div className="hero-overlay" />

 <div className="hero-food-showcase" aria-hidden="true">
  
  <div className="food-glow"></div>

  <div className="food-image-card">
    <img
      src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
      alt=""
    />
  </div>

  <div className="food-badge badge-top">
    <strong>4.9 ★</strong>
    <span>Avaliação dos clientes</span>
  </div>

  <div className="food-badge badge-bottom">
    <strong>Chef Especial</strong>
    <span>Prato mais pedido</span>
  </div>
</div>

  <div className="hero-content container">
    <span className="kicker">
      Experiência gastronômica
    </span>

    <h1>
      Uma experiência que começa no ambiente e permanece em cada sabor.
    </h1>

    <p>
      No Sabor Nobre, cada detalhe foi pensado para unir gastronomia,
      elegância e presença em uma experiência completa, sofisticada
      e memorável.
    </p>

    <div className="hero-actions">
      <NavLink
        to="/cardapio"
        className="btn btn-primary"
      >
        Ver cardápio
      </NavLink>

      <NavLink
        to="/reservas"
        className="btn btn-secondary"
      >
        Reservar mesa
      </NavLink>
    </div>
  </div>
</section>

      <section className="container section-grid intro-grid">
        <div className="intro-content">
          <span className="section-kicker">Sobre a experiência</span>
          <h2>Mais do que servir pratos, criamos momentos que merecem ser lembrados.</h2>
          <p className="section-copy">
            O Sabor Nobre foi pensado para transmitir requinte, conforto e personalidade.
            Um espaço onde gastronomia, atendimento e atmosfera se encontram para criar
            uma experiência à altura de ocasiões especiais.
          </p>
        </div>

        <div className="stat-card">
          {highlights.map((item) => (
            <div key={item} className="stat-line">
              <span className="stat-icon">•</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container section-block">
        <div className="section-header">
          <span className="section-kicker">Destaques da casa</span>
          <h2>Pratos que reforçam a identidade e a sofisticação da experiência.</h2>
          <p className="section-copy section-copy-narrow">
            Seleções pensadas para valorizar ingredientes, apresentação e sensações à mesa.
          </p>
        </div>

        <div className="card-grid three-cols">
          {featured.map((item) => (
            <article key={item.title} className="feature-card">
              <div className="feature-media">
                <img src={item.image} alt={item.title} className="feature-image" />
              </div>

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
          <div className="cta-band-content">
            <span className="section-kicker">Reservas</span>
            <h2>Viva uma experiência pensada para impressionar em cada detalhe.</h2>
            <p>
              Faça sua reserva e descubra um ambiente criado para transformar encontros,
              celebrações e momentos especiais em algo memorável.
            </p>
          </div>

          <NavLink to="/reservas" className="btn btn-primary">
            Reservar agora
          </NavLink>
        </div>
      </section>
    </>
  );
}