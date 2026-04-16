import React from 'react';
import ambiente from '../assets/ambiente_principal.png';
import mesa from '../assets/detalhes_mesa.png';
import entrada from '../assets/entrada_autoral.png';
import prato from '../assets/prato_principal.png';
import sobremesa from '../assets/sobremesa_especial.png';
import lounge from '../assets/lounge_restaurante.png';
import atendimento from '../assets/atendimento_experiencia.png';
import drinks from '../assets/carta_drinks.png';

const gallery = [
  { title: 'Ambiente elegante e acolhedor', image: ambiente },
  { title: 'Detalhes que valorizam a experiência', image: mesa },
  { title: 'Entradas com identidade autoral', image: entrada },
  { title: 'Pratos principais com apresentação refinada', image: prato },
  { title: 'Sobremesas que finalizam com sofisticação', image: sobremesa },
  { title: 'Lounge pensado para momentos especiais', image: lounge },
  { title: 'Atendimento que faz a diferença', image: atendimento },
  { title: 'Drinks e combinações exclusivas', image: drinks },
];

export default function Galeria() {
  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Galeria</span>

        <h1>
          Uma experiência que se revela nos detalhes, no ambiente e em cada prato.
        </h1>

        <p>
          Cada imagem representa um momento. Do ambiente à apresentação, tudo foi
          pensado para criar uma experiência visual que desperta desejo e reforça
          a identidade do restaurante.
        </p>
      </div>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <article
            key={index}
            className={`gallery-card gallery-${(index % 4) + 1}`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="gallery-image"
            />

            <div className="gallery-overlay">
              <span>{item.title}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}