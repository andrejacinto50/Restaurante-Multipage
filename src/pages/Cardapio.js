import React from 'react';

const sections = {
  Entradas: [
    [
      'Bruschetta Especial',
      'Pão artesanal levemente crocante, tomates frescos temperados e finalização com toque de ervas.',
      'R$ 32',
    ],
    [
      'Croqueta de Costela',
      'Casquinha dourada, recheio cremoso e sabor intenso em uma entrada marcante.',
      'R$ 38',
    ],
    [
      'Tartar da Casa',
      'Preparação fresca e delicada, com temperos equilibrados e apresentação refinada.',
      'R$ 46',
    ],
  ],
  Principais: [
    [
      'Risoto de Cogumelos',
      'Cremoso na medida certa, com cogumelos selecionados e acabamento elegante.',
      'R$ 72',
    ],
    [
      'Filé ao Molho Especial',
      'Corte nobre com preparo preciso, molho autoral e acompanhamentos que completam a experiência.',
      'R$ 89',
    ],
    [
      'Salmão Grelhado',
      'Leve, sofisticado e servido com combinação pensada para valorizar sabor e textura.',
      'R$ 84',
    ],
  ],
  Sobremesas: [
    [
      'Cheesecake Artesanal',
      'Textura suave, equilíbrio na doçura e finalização delicada para encerrar a experiência.',
      'R$ 28',
    ],
    [
      'Mousse de Chocolate Belga',
      'Intensa, cremosa e elegante, ideal para quem busca uma sobremesa marcante.',
      'R$ 26',
    ],
    [
      'Pudim da Casa',
      'Clássico reinterpretado com leveza, cremosidade e apresentação refinada.',
      'R$ 24',
    ],
  ],
  Bebidas: [
    [
      'Drinks Autorais',
      'Combinações exclusivas criadas para acompanhar diferentes momentos da experiência.',
      'a partir de R$ 29',
    ],
    [
      'Carta de Vinhos',
      'Seleção especial com rótulos escolhidos para harmonizar com o cardápio da casa.',
      'seleção especial',
    ],
    [
      'Sucos Naturais',
      'Preparados com frutas selecionadas para oferecer frescor e equilíbrio à mesa.',
      'R$ 14',
    ],
  ],
};

export default function Cardapio() {
  return (
    <section className="container page-section">
      <div className="page-header center-header">
        <span className="section-kicker">Cardápio</span>
        <h1>Sabores pensados para transformar cada escolha em experiência.</h1>
        <p>
          Uma seleção que valoriza ingredientes, apresentação e combinações criadas
          para tornar cada momento à mesa ainda mais especial.
        </p>
      </div>

      <div className="menu-layout">
        {Object.entries(sections).map(([title, items]) => (
          <article key={title} className="menu-card">
            <h2>{title}</h2>
            <div className="menu-items">
              {items.map(([name, description, price]) => (
                <div key={name} className="menu-item-row">
                  <div>
                    <h3>{name}</h3>
                    <p>{description}</p>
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