import React from 'react';

export default function Reservas() {
  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Reservas</span>
        <h1>Uma página focada em conversão e contato rápido.</h1>
        <p>
          Para restaurantes, a reserva precisa estar sempre acessível. Aqui, o cliente encontra
          horário, endereço e os principais caminhos para entrar em contato.
        </p>
      </div>

      <div className="reservation-layout">
        <div className="reservation-card">
          <h2>Faça sua reserva</h2>
          <p>Atendimento rápido pelo WhatsApp para confirmar mesa, horário e disponibilidade.</p>
          <a href="https://wa.me/5548991087702" target="_blank" rel="noreferrer" className="btn btn-primary full-btn">
            Reservar pelo WhatsApp
          </a>
        </div>

        <div className="reservation-card dark-card">
          <h3>Informações</h3>
          <ul className="info-list">
            <li><strong>Horário:</strong> Terça a domingo • 18h às 23h</li>
            <li><strong>Endereço:</strong> Rua das Palmeiras, 250 - Centro</li>
            <li><strong>Telefone:</strong> (48) 99108-7702</li>
            <li><strong>Estacionamento:</strong> Conveniado</li>
          </ul>
        </div>
      </div>

      <div className="map-card">
        <h2>Localização</h2>
        <p>Espaço reservado para mapa, integração com Google Maps ou instruções de chegada.</p>
        <div className="map-placeholder">Mapa / localização</div>
      </div>
    </section>
  );
}
