import React, { useState } from "react";

const MiniArticles = () => {
  const articles = [
    {
      category: "💡 Dicas de Consumo Consciente",
      items: [
        "Separar resíduos recicláveis: transforme lixo em novos produtos e proteja rios e cooperativas",
        "Reutilizar materiais: potes, sacolas e embalagens ganham novas funções, economizando recursos e energia",
        "Evitar desperdício alimentar: aproveite integralmente os alimentos e reduza emissões de gases e consumo de água"
      ],
      color: "#e0f2ec"
    },
    {
      category: "🔬 Inovações Sustentáveis",
      items: [
        "Telhados verdes: reduzem calor, absorvem água da chuva e criam microclimas saudáveis",
        "Plásticos biodegradáveis: decomposição rápida, sem microplásticos, preservando rios e oceanos",
        "Captação de água da chuva: economiza recursos, combate escassez e promove consumo consciente"
      ],
      color: "#f0f7f2"
    },
    {
      category: "🌿 Curiosidades Ambientais",
      items: [
        "Plásticos biodegradáveis: de mandioca ou batata, decompõem-se sem microplásticos",
        "Reuso de água: até 150 litros economizados por semana",
        "Telhados verdes: microclimas mais saudáveis e controle de enchentes locais"
      ],
      color: "#d9f0e6"
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleCard = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="MiniArticles" style={{ padding: "4rem 2rem", backgroundColor: "#d9f0e6" }}>
      {articles.map((section, index) => (
        <div 
          key={index} 
          style={{ 
            marginBottom: "2.5rem",  // aumento do espaço entre cards
            maxWidth: "800px", 
            margin: "0 auto",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 3px 8px rgba(0,0,0,0.12)"
          }}
        >
          <div 
            onClick={() => toggleCard(index)} 
            style={{ 
              cursor: "pointer",
              padding: "1.5rem 2rem",  // mais padding interno
              backgroundColor: section.color,
              fontWeight: "600",
              fontSize: "1.2rem"
            }}
          >
            {section.category}
          </div>
          {openIndex === index && (
            <ul style={{ padding: "1.5rem 2rem", backgroundColor: "#ffffff", lineHeight: 1.8, gap: "0.75rem", display: "flex", flexDirection: "column" }}>
              {section.items.map((item, i) => (
                <li key={i} style={{ marginBottom: "0.75rem" }}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
};

export default MiniArticles;