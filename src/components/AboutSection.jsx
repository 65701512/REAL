// src/components/AboutSection.jsx
import React from "react";

const AboutSection = () => (
  <section
    id="about"
    style={{
      padding: "3rem 1rem", // sensação de respiro lateral
      textAlign: "center",
      backgroundColor: "#99C1B9",
      display: "flex",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        position: "relative",
        backgroundImage: "url('/city2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "2rem",
        borderRadius: "12px", // cantos arredondados
        maxWidth: "900px",     // largura máxima para dar respiro
        margin: "0 auto",      // centraliza horizontalmente
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
        color: "#ffffff",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
          borderRadius: "12px", // garante cantos arredondados no overlay também
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            marginBottom: "1rem",
            color: "#ffffff",
          }}
        >
          Nossa Missão
        </h2>
        <p
          style={{
            fontSize: "1.2rem",
            lineHeight: 1.6,
            color: "#ffffff",
            fontWeight: 400,
          }}
        >
          Conectamos Município, Meio Ambiente e Sociedade para promover gestão ambiental eficiente, ética e sustentável, por meio de conscientização, monitoramento de resíduos e implementação de soluções corretivas e preventivas.
        </p>
      </div>
    </div>

    {/* Media Queries */}
    <style>
      {`
        @media (max-width: 768px) {
          section#about {
            padding: 2rem 1rem;
          }
          section#about > div {
            width: 100% !important;
            padding: 1.5rem !important;
          }
          h2 {
            font-size: 1.5rem !important;
          }
          p {
            font-size: 1rem !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1200px) {
          section#about > div {
            padding: 2rem 1.5rem !important;
          }
          h2 {
            font-size: 1.75rem !important;
          }
          p {
            font-size: 1.1rem !important;
          }
        }
      `}
    </style>
  </section>
);

export default AboutSection;