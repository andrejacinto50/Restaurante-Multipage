import React from 'react';

export default function Sobre() {
  return (
    <section className="container page-section">
      <div className="page-header">
        <span className="section-kicker">Sobre o restaurante</span>
        <h1>Uma proposta gastronômica construída para unir sabor, ambiente e presença.</h1>
        <p>
          No Sabor Nobre, cada detalhe foi pensado para criar uma experiência que vai além do prato,
          valorizando o momento, a atmosfera e a conexão entre gastronomia e memória.
        </p>
      </div>

      <div className="section-grid about-layout">
        <div className="about-copy">
          <p>
            O Sabor Nobre nasce da ideia de que uma boa experiência à mesa começa antes mesmo do
            primeiro pedido. Ela está no ambiente, no cuidado com a apresentação, na escolha dos
            ingredientes e na forma como cada encontro é vivido.
          </p>

          <p>
            Com uma proposta sofisticada e acolhedora, o restaurante combina estética, sabor e
            atendimento para transformar almoços, jantares e ocasiões especiais em momentos mais
            marcantes e memoráveis.
          </p>

          <p>
            Cada espaço, cada prato e cada detalhe da identidade foram pensados para transmitir
            elegância, personalidade e uma sensação de exclusividade que valoriza a experiência do
            início ao fim.
          </p>
        </div>

        <div className="about-panel">
          <div className="about-highlight">
            <strong>Ambiente sofisticado</strong>
            <span>Uma atmosfera elegante e acolhedora para ocasiões especiais.</span>
          </div>

          <div className="about-highlight">
            <strong>Gastronomia autoral</strong>
            <span>Pratos pensados para equilibrar apresentação, sabor e identidade.</span>
          </div>

          <div className="about-highlight">
            <strong>Atendimento atencioso</strong>
            <span>Uma experiência conduzida com cuidado em cada etapa do serviço.</span>
          </div>
        </div>
      </div>
    </section>
  );
}