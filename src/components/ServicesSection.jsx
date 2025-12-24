// src/components/ServicesSection.jsx
import React from "react";

const services = [
  { icon: "♻️", title: "Gestão de Resíduos Sólidos", description: "Planejamento e manejo adequado para reduzir impactos e promover a reciclagem." },
  { icon: "📊", title: "Consultoria Ambiental Técnica", description: "Apoio especializado para atender normas, legislações e boas práticas ambientais." },
  { icon: "🔍", title: "Monitoramento e Fiscalização", description: "Acompanhamento técnico de atividades e prevenção de riscos ambientais." },
  { icon: "📑", title: "Planos de Gerenciamento (RCC e RSU)", description: "Elaboração de planos completos para resíduos da construção civil e urbanos." },
  { icon: "🌱", title: "Projetos de Inovação Sustentável", description: "Soluções criativas que unem tecnologia, responsabilidade social e preservação." },
];

const ServiceCard = ({ icon, title, description }) => (
  <div
    className="service-card"
    style={{
      backgroundColor: "rgba(46,125,50,0.92)",
      color: "#ffffff",
      width: "304px",
      minHeight: "220px",
      padding: "1.5rem 1.2rem",
      borderRadius: "24px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "center",
      overflow: "hidden",
      backdropFilter: "blur(3px)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15)";
    }}
  >
    <div
      style={{
        backgroundColor: "#66bb6a",
        color: "#003D33",
        borderRadius: "50%",
        width: "64px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.8rem",
        marginBottom: "1rem",
        boxShadow: "inset 0 -4px 10px rgba(0,0,0,0.06)",
      }}
    >
      {icon}
    </div>
    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.6rem", color: "#ffffff" }}>{title}</h3>
    <p className="service-description" style={{ fontSize: "0.95rem", lineHeight: 1.45, color: "#E8F6F0" }}>{description}</p>
  </div>
);

const ServicesSection = () => (
  <section
    id="services"
    style={{
      padding: "3rem 1rem",
      backgroundImage: "url('/poluhidro.avif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      color: "#FFFFFF",
      margin: "0 auto",      // 🔹 centraliza horizontalmente
      maxWidth: "95%",       // 🔹 mantém a mesma margem lateral do Hero/Header
      borderRadius: "12px",  // 🔹 cantos arredondados padronizados
    }}
  >
    <h2
      style={{
        fontSize: "1.8rem",
        fontWeight: "700",
        textAlign: "center",
        marginBottom: "2rem",
        color: "#ffffff",
        textShadow: "1px 1px 4px rgba(0,0,0,0.4)",
      }}
    >
      Soluções
    </h2>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: "2rem", justifyItems: "center", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", gridColumn: "1 / 4" }}>
        <ServiceCard {...services[0]} />
        <ServiceCard {...services[1]} />
      </div>
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", gridColumn: "1 / 4" }}>
        <ServiceCard {...services[2]} />
        <ServiceCard {...services[3]} />
        <ServiceCard {...services[4]} />
      </div>
    </div>

    {/* Media Queries */}
    <style>
      {`
        @media (max-width: 768px) {
          #services > div {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }
          #services > div > div {
            flex-direction: column !important;
            gap: 1.5rem !important;
          }
          #services h2 {
            font-size: 1.5rem !important;
          }
          .service-card {
            text-align: left !important;
            align-items: flex-start !important;
          }
        }
      `}
    </style>
  </section>
);

export default ServicesSection;