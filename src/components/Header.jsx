// src/components/Header.jsx
import React from "react";

const linkStyle = {
  margin: "0 1rem",
  color: "#FFFFFF",
  textDecoration: "none",
  fontWeight: 600,
  transition: "color 0.3s",
};

const Header = () => (
  <header
    style={{
      backgroundImage: "url('/lago.avif')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "#FFFFFF",
      padding: "1rem 1rem",
      margin: "1rem auto 0 auto", // 🔹 adiciona margem superior
      maxWidth: "95%",            // 🔹 mantém borda lateral igual ao Hero
      borderRadius: "12px",       // 🔹 acabamento arredondado
      position: "relative",
      borderLeft: "4px solid #FFFFFF",  // ✅ borda lateral esquerda
      borderRight: "4px solid #FFFFFF", // ✅ borda lateral direita
    }}
  >
    {/* Navegação */}
    <nav
      style={{
        display: "flex",
        justifyContent: "flex-end",
        flexWrap: "wrap",
        gap: "1rem",
        marginBottom: "1rem",
        zIndex: 10,
        position: "relative",
      }}
    >
      <a href="#hero" style={linkStyle}>Início</a>
      <a href="#about" style={linkStyle}>Sobre</a>
      <a href="#services" style={linkStyle}>Soluções</a>
      <a href="#contact" style={linkStyle}>Contato</a>
      <a href="/blog" style={linkStyle} translate="no">Blog</a>
    </nav>

    {/* Logo + Frase */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        minHeight: "250px",
        paddingTop: "2rem",
        paddingBottom: "2rem",
      }}
    >
      <img
        src="/real.avif"
        alt="real Logo"
        style={{
          height: "180px",
          maxWidth: "90%",
          width: "auto",
          marginRight: "2rem",
        }}
      />
      <div style={{ textAlign: "center", flex: 1, minWidth: "280px" }}>
        <p
          style={{
            fontSize: "1.6rem",
            fontWeight: "600",
            margin: 0,
            color: "#FFFFFF",
            lineHeight: 1.6,
          }}
        >
          Transformamos desafios ambientais em soluções sustentáveis com
          inteligência e propósito.
        </p>
      </div>
    </div>

    {/* Responsividade */}
    <style>
      {`
        @media (max-width: 768px) {
          nav {
            justify-content: center !important;
          }
          nav a {
            margin: 0.3rem !important;
            font-size: 0.95rem !important;
          }
          img {
            height: 150px !important;
            margin-right: 1rem !important;
          }
          div > p {
            font-size: 1.2rem !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1200px) {
          img {
            height: 180px !important;
          }
          div > p {
            font-size: 1.4rem !important;
          }
        }
      `}
    </style>
  </header>
);

export default Header;