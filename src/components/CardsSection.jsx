import React from "react";

const CardsSection = () => {
  return (
    <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
      <div>
        <h4>Dicas de Consumo Consciente</h4>
        <ul>
          <li>Reutilizar garrafas de vidro...</li>
          <li>Separar corretamente os recicláveis...</li>
          <li>Aproveitar integralmente alimentos...</li>
        </ul>
      </div>
      <div>
        <h4>Inovações Sustentáveis</h4>
        <ul>
          <li>Telhados verdes...</li>
          <li>Plásticos biodegradáveis...</li>
          <li>Sistemas de captação de água...</li>
        </ul>
      </div>
      <div>
        <h4>Curiosidades da Natureza</h4>
        <ul>
          <li>Uma árvore madura pode absorver até 150 kg de CO₂...</li>
          <li>Cupins constroem estruturas de ventilação natural...</li>
          <li>Abelhas polinizam cerca de 70% das plantas cultivadas...</li>
        </ul>
      </div>
    </div>
  );
};

export default CardsSection;