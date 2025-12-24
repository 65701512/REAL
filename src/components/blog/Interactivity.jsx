// src/components/Interactivity.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Interactivity = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const navigate = useNavigate();

  const interactivityData = [
    {
      button: "Participar",
      color: "#3ba55d",
      text: `🌱 Você sabia?
• Água: 1/3 da água potável do mundo é desperdiçada. Cada economia conta!
• Energia: Desligar aparelhos em stand-by pode reduzir até 10% da conta de energia e das emissões de CO₂.
• Resíduos: Reciclar apenas uma lata de alumínio economiza energia suficiente para ligar uma TV por 3 horas.
• Biodiversidade: O Brasil abriga cerca de 10% das espécies do planeta. Conservar áreas verdes protege toda a vida.
• Consumo consciente: Optar por produtos locais reduz emissão de gases e fortalece a economia comunitária.
Faça a sua parte hoje! 💧💡♻️🌳🛒`
    },
    {
      button: "Descobrir",
      color: "#1da1f2",
      text: `Função: Revela curiosidades e aprendizados sobre meio ambiente, transformando informação em ação.
Conteúdo:
1. Reciclagem Criativa: 1 tonelada de papel reciclado salva cerca de 17 árvores.
2. Água é Vida: 1 litro de óleo de cozinha descartado na pia pode poluir até 1 milhão de litros de água.
3. Energia Sustentável: Substituir lâmpadas convencionais por LED em uma casa média pode reduzir o consumo de energia em até 80%.
4. Biodiversidade Urbana: Jardins verticais e hortas comunitárias melhoram a qualidade do ar e atraem polinizadores.
5. Mudança de Hábitos: Pequenos gestos, como levar sacolas reutilizáveis ou evitar produtos descartáveis, geram efeito multiplicador.
Objetivo: Transformar curiosidade em aprendizado aplicável, reforçando engajamento e conscientização.`
    },
    {
      button: "Compartilhar",
      color: "#f5a623",
      action: () => navigate("/cop30") // 👉 Redireciona direto para a página Cop30
    }
  ];

  const toggleCard = (index) => {
    if (interactivityData[index].action) {
      // Se for o botão com ação (Compartilhar), executa a ação
      interactivityData[index].action();
    } else {
      // Caso contrário, abre/fecha o card de texto
      setOpenIndex(openIndex === index ? null : index);
    }
  };

  return (
    <section id="Interactivity" style={{ padding: "4rem 2rem", backgroundColor: "#f0f7f2" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "2rem"
        }}
      >
        {interactivityData.map((section, index) => (
          <button
            key={index}
            onClick={() => toggleCard(index)}
            style={{
              backgroundColor: section.color,
              color: "#fff",
              border: "none",
              padding: "1rem 2rem",
              cursor: "pointer",
              borderRadius: "8px",
              flex: "1 1 200px",
              maxWidth: "250px",
              fontWeight: "600"
            }}
          >
            {section.button}
          </button>
        ))}
      </div>

      {interactivityData.map(
        (section, index) =>
          openIndex === index &&
          section.text && (
            <div
              key={index}
              style={{
                backgroundColor: "#ffffff",
                padding: "1.5rem",
                borderRadius: "8px",
                maxWidth: "700px",
                margin: "0 auto",
                lineHeight: 1.7,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{section.text}</pre>
            </div>
          )
      )}
    </section>
  );
};

export default Interactivity;