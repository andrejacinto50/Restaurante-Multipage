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
  { title: 'Ambiente principal', image: ambiente },
  { title: 'Detalhes da mesa', image: mesa },
  { title: 'Entrada autoral', image: entrada },
  { title: 'Prato principal', image: prato },
  { title: 'Sobremesa especial', image: sobremesa },
  { title: 'Lounge do restaurante', image: lounge },
  { title: 'Atendimento e experiência', image: atendimento },
  { title: 'Carta de drinks', image: drinks },
];

export default function Galeria() {
  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Galeria</span>
        <h1>Fotos que reforçam o valor do ambiente e da culinária.</h1>
        <p>
          Restaurantes vendem muito pela imagem. Uma galeria bem organizada aumenta desejo,
          transmite confiança e ajuda o cliente a imaginar a experiência.
        </p>
      </div>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <article key={item} className={`gallery-card gallery-${(index % 4) + 1}`}>
           
  <>
  <img
    src={item.image}
    alt={item.title}
    className="gallery-image"
  />

  <div className="gallery-overlay">
    <span>{item.title}</span>
  </div>
</>
          </article>
        ))}
      </div>
    </section>
  );
}
