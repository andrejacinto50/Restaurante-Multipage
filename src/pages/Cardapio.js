import React from 'react';

const sections = {
  Entradas: [
    ['Bruschetta Especial', 'R$ 32'],
    ['Croqueta de Costela', 'R$ 38'],
    ['Tartar da Casa', 'R$ 46'],
  ],
  Principais: [
    ['Risoto de Cogumelos', 'R$ 72'],
    ['Filé ao Molho Especial', 'R$ 89'],
    ['Salmão Grelhado', 'R$ 84'],
  ],
  Sobremesas: [
    ['Cheesecake Artesanal', 'R$ 28'],
    ['Mousse de Chocolate Belga', 'R$ 26'],
    ['Pudim da Casa', 'R$ 24'],
  ],
  Bebidas: [
    ['Drinks Autorais', 'a partir de R$ 29'],
    ['Carta de Vinhos', 'seleção especial'],
    ['Sucos Naturais', 'R$ 14'],
  ],
};

export default function Cardapio() {
  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Cardápio</span>
        <h1>Um cardápio organizado para valorizar cada prato.</h1>
        <p>
          Em um site profissional de restaurante, o cardápio merece página própria,
          leitura fácil e organização que facilite a decisão do cliente.
        </p>
      </div>

      <div className="menu-layout">
        {Object.entries(sections).map(([title, items]) => (
          <article key={title} className="menu-card">
            <h2>{title}</h2>
            <div className="menu-items">
              {items.map(([name, price]) => (
                <div key={name} className="menu-item-row">
                  <div>
                    <h3>{name}</h3>
                    <p>Descrição curta para reforçar apresentação e valor.</p>
                  </div>
                  <span>{price}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
