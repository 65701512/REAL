// src/components/HeroSection.jsx
import React, { useState } from "react";

const heroSlides = [
  {
    title: "Estratégia Verde",
    message:
      "Unimos ação e planejamento para apoiar soluções ambientais eficientes. Cada iniciativa é pensada com responsabilidade, ética e foco em resultados positivos e mensuráveis, sempre respeitando normas técnicas e princípios de sustentabilidade.",
    background: "/floresta.jpg",
  },
  {
    title: "Inovação Sustentável",
    message:
      "Exploramos soluções inteligentes para transformar resíduos em oportunidades. Investimos em pesquisas e tecnologias que promovem eficiência ambiental, integrando ciência, estratégia e engajamento social, com objetivo de apoiar iniciativas que gerem impactos positivos.",
    background: "/laboratorio.avif",
  },
  {
    title: "Parceria Verde",
    message:
      "Conectamos empresas, comunidades e instituições para fortalecer a responsabilidade socioambiental. Cada ação é planejada para colaborar com a preservação ambiental e o desenvolvimento sustentável, garantindo alinhamento com boas práticas e regulamentações vigentes.",
    background: "/parceria-verde.avif",
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = heroSlides[activeIndex];

  return (
    <section id="hero" style={{ padding: "2rem 1rem", textAlign: "center", position: "relative" }}>
      {/* Botões de navegação */}
      <div
        style={{
          padding: "1.5rem 0",
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        {heroSlides.map((s, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            style={{
              padding: "0.8rem 1.5rem",
              fontSize: "1rem",
              fontWeight: 600,
              borderRadius: "8px",
              border: activeIndex === i ? "2px solid #004C40" : "2px solid transparent",
              backgroundColor: "#004C40",
              color: "#FFFFFF",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Slide ativo */}
      <div
        style={{
          minHeight: "400px",
          backgroundImage: `url(${slide.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
          position: "relative",
          borderRadius: "12px", // cantos arredondados
          margin: "0 auto",     // centraliza horizontalmente
          maxWidth: "95%",      // mantém pequenas bordas laterais
          transition: "background 0.5s ease",
        }}
      >
        {/* Overlay para escurecer imagem e melhorar contraste do texto */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.3)", // escurece 30%
            zIndex: 1,
            borderRadius: "12px",
          }}
        />

        {/* Texto */}
        <div style={{ zIndex: 2, maxWidth: "800px", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "#FFFFFF",
            }}
          >
            {slide.title}
          </h2>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.6, color: "#FFFFFF" }}>
            {slide.message}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;