import React from 'react';

export default function Reservas() {
  const whatsappLink = 'https://wa.me/5548991087702';
  const mapsLink =
    'https://www.google.com/maps/search/?api=1&query=Ganchos+de+Fora,+Governador+Celso+Ramos,+SC';
  const mapsEmbed =
    'https://www.google.com/maps?q=Ganchos%20de%20Fora,%20Governador%20Celso%20Ramos,%20SC&z=15&output=embed';

  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Reservas</span>
        <h1>Reserve sua mesa com praticidade e encontre o restaurante com facilidade.</h1>
        <p>
          Uma experiência especial começa antes mesmo da chegada. Aqui, o cliente encontra os
          principais caminhos para reservar, localizar o restaurante e planejar a visita com mais
          segurança e conforto.
        </p>
      </div>

      <div className="reservation-layout">
        <div className="reservation-card">
          <span className="section-kicker">Reserva rápida</span>
          <h2>Faça sua reserva pelo WhatsApp</h2>
          <p>
            Atendimento rápido para confirmar mesa, horário e disponibilidade, com praticidade e
            atenção em cada detalhe do seu pedido.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary full-btn"
          >
            Reservar pelo WhatsApp
          </a>
        </div>

        <div className="reservation-card dark-card">
          <span className="section-kicker">Informações</span>
          <h3>Planeje sua visita</h3>

          <ul className="info-list">
            <li>
              <strong>Horário:</strong> Terça a domingo • 18h às 23h
            </li>
            <li>
              <strong>Localização:</strong> Ganchos de Fora, Governador Celso Ramos - SC
            </li>
            <li>
              <strong>Telefone:</strong> (48) 99108-7702
            </li>
            <li>
              <strong>Estacionamento:</strong> Consulte disponibilidade na reserva
            </li>
          </ul>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary full-btn"
            style={{ marginTop: '18px' }}
          >
            Abrir no Google Maps
          </a>
        </div>
      </div>

      <div className="map-card">
        <span className="section-kicker">Localização</span>
        <h2>Encontre o Sabor Nobre com facilidade</h2>
        <p>
          Estamos localizados em Ganchos de Fora, em Governador Celso Ramos - SC, em uma região
          ideal para quem busca uma experiência gastronômica especial com conforto e praticidade no
          acesso.
        </p>

        <div className="map-embed">
          <iframe
            title="Mapa de localização do Sabor Nobre"
            src={mapsEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}