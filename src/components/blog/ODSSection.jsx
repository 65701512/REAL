import React, { useState, useEffect } from "react";

const ODSSection = () => {
  const odsData = [
    {
      icon: "🌊",
      title: "Água Potável e Saneamento – ODS 6",
      description: [
        "Quase metade da água tratada no Brasil se perde antes de chegar às casas. Muitas comunidades enfrentam torneiras secas ou água poluída, afetando saúde e qualidade de vida.",
        "Para transformar essa realidade, cidadãos e comunidades podem adotar atitudes simples e eficazes:",
        "• Reaproveitar água doméstica de forma segura, diminuindo desperdício;",
        "• Denunciar vazamentos e problemas de distribuição, garantindo que mais pessoas tenham acesso;",
        "• Apoiar projetos de captação e reuso comunitários, fortalecendo soluções locais.",
        "Essas práticas aproximam o cotidiano das metas globais: garantir água limpa como direito de todos."
      ],
      color: "#1da1f2"
    },
    {
      icon: "🏘️",
      title: "Cidades e Comunidades Sustentáveis – ODS 11",
      description: [
        "O crescimento urbano desordenado cria bolsões de calor, ruas sem drenagem e escassez de áreas verdes. Isso impacta diretamente a qualidade de vida das pessoas, especialmente nas periferias, tornando cidades menos seguras, confortáveis e inclusivas.",
        "Para transformar o ambiente urbano, cada cidadão pode agir de forma concreta:",
        "• Participar de mutirões de revitalização e limpeza, recuperando espaços públicos e promovendo bem-estar;",
        "• Incentivar projetos de mobilidade ativa, como ciclovias e calçadas seguras, tornando a cidade mais acessível;",
        "• Apoiar conselhos e associações locais de urbanismo, trazendo a voz da comunidade para decisões concretas.",
        "As pequenas ações conectam a um objetivo maior: cidades mais resilientes, verdes e inclusivas para todos."
      ],
      color: "#3ba55d"
    },
    {
      icon: "♻️",
      title: "Consumo e Produção Responsáveis – ODS 12",
      description: [
        "No Brasil, cerca de 40% dos alimentos produzidos são desperdiçados, enquanto toneladas de resíduos plásticos poluem rios e oceanos diariamente. Cada compra, descarte ou escolha de consumo afeta diretamente o meio ambiente e a vida das pessoas.",
        "Cada cidadão pode agir e contribuir de forma concreta:",
        "• Planejar compras e evitar desperdício, transformando escolhas do dia a dia em economia e sustentabilidade;",
        "• Priorizar produtos sustentáveis, fortalecendo práticas que respeitam o meio ambiente e a sociedade;",
        "• Reutilizar, reciclar e separar resíduos corretamente, diminuindo a pressão sobre aterros e rios;",
        "• Apoiar iniciativas comunitárias de consumo consciente, engajando vizinhos e a comunidade.",
        "Decisões individuais somam forças em um movimento global por responsabilidade e equilíbrio."
      ],
      color: "#f5a623"
    },
    {
      icon: "🌡️",
      title: "Ação Climática – ODS 13",
      description: [
        "As mudanças climáticas já estão presentes no dia a dia: enchentes, calor extremo, poluição e vulnerabilidade aumentam especialmente nas áreas periféricas. Cada ação local é uma resposta direta para proteger vidas, comunidades e o ambiente.",
        "Para responder a esse desafio, cada cidadão e comunidade pode agir assim:",
        "• Plantar árvores e apoiar reflorestamento urbano, criando sombra, microclimas e captando carbono;",
        "• Reduzir o uso de veículos individuais e incentivar transporte coletivo ou mobilidade ativa, diminuindo emissões e poluição;",
        "• Participar de consultas públicas sobre adaptação climática, garantindo que decisões políticas reflitam necessidades locais.",
        "Cada gesto fortalece a defesa do clima hoje e assegura condições dignas para o futuro."
      ],
      color: "#e74c3c"
    },
    {
      icon: "⚖️",
      title: "Paz, Justiça e Instituições Eficazes – ODS 16",
      description: [
        "A sustentabilidade não se mantém sem confiança. Fiscalizações frágeis, pouca participação social e instituições desestruturadas podem gerar impunidade ambiental e desigualdade. Cada ação local fortalece a governança e protege o território.",
        "Caminhos de engajamento cidadão:",
        "• Participar de audiências públicas e conselhos ambientais, garantindo que decisões reflitam a realidade local;",
        "• Registrar e acompanhar denúncias ambientais, monitorando a aplicação das leis;",
        "• Exigir acesso a dados e informações públicas, promovendo transparência e responsabilidade.",
        "A união entre deveres e direitos fortalece a confiança nas instituições e protege o território. Cidades e comunidades mais justas, transparentes e ambientalmente equilibradas."
      ],
      color: "#8e44ad"
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCard = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sectionBackground = windowWidth >= 1024 ? "#cce2dc" : "#f0f7f2";

  return (
    <section id="ODSSection" style={{ padding: "4rem 2rem", backgroundColor: sectionBackground }}>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>📌 Do Local ao Global</h2>
      <p style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
        Cada ação em nosso território reflete impactos que ultrapassam fronteiras, orientando-se pelos Objetivos de Desenvolvimento Sustentável.
      </p>
      {odsData.map((ods, index) => (
        <div
          key={index}
          style={{
            maxWidth: "800px",   // limite para harmonizar largura
            margin: "0 auto 1rem",
            borderRadius: "8px",
            backgroundColor: ods.color,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
          }}
        >
          <div
            onClick={() => toggleCard(index)}
            style={{
              cursor: "pointer",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#fff"
            }}
          >
            <h3 style={{ margin: 0 }}>{ods.icon} {ods.title}</h3>
            <span style={{ fontSize: "1.5rem" }}>{openIndex === index ? "−" : "+"}</span>
          </div>
          {openIndex === index && (
            <div style={{ padding: "1rem", borderTop: "1px solid rgba(255,255,255,0.3)" }}>
              {ods.description.map((line, i) => (
                <p key={i} style={{ margin: "0.5rem 0", lineHeight: 1.7, color: "#fff" }}>{line}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default ODSSection;