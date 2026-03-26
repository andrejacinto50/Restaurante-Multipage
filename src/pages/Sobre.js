import React from 'react';

export default function Sobre() {
  return (
    <section className="container page-section">
      <div className="page-header">
        <span className="section-kicker">Sobre o restaurante</span>
        <h1>História, conceito e identidade em uma página própria.</h1>
      </div>

      <div className="section-grid about-layout">
        <div className="about-copy">
          <p>
            O Sabor Nobre é um projeto demonstrativo pensado para mostrar como um restaurante
            pode transmitir sofisticação, confiança e desejo por meio de um site bem construído.
          </p>
          <p>
            Aqui, o foco não é apenas exibir informações, mas criar uma apresentação que valoriza
            a marca, fortalece a experiência e facilita o contato com o cliente.
          </p>
          <p>
            Esse tipo de estrutura ajuda o restaurante a parecer mais organizado, mais profissional
            e muito mais preparado para receber reservas e novos visitantes.
          </p>
        </div>

        <div className="about-panel">
          <div className="about-highlight">
            <strong>Ambiente elegante</strong>
            <span>Visual premium e acolhedor</span>
          </div>
          <div className="about-highlight">
            <strong>Atendimento memorável</strong>
            <span>Foco em experiência e retorno</span>
          </div>
          <div className="about-highlight">
            <strong>Presença digital forte</strong>
            <span>Marca valorizada desde o primeiro clique</span>
          </div>
        </div>
      </div>
    </section>
  );
}
