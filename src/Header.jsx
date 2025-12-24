import React from "react";

const linkStyle = {
  margin: "0 1rem",
  color: "white",
  textDecoration: "none",
  fontWeight: 600,
};

const Header = () => (
  <header style={{ backgroundColor: "#004C40", color: "white", padding: "1.5rem 2rem" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
      <img public="/real.avif" alt="real" style={{ height: "80px" }} />
      <div style={{ textAlign: "center", flex: 1, margin: "0 2rem" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: "700", margin: 0 }}>
          Construindo um futuro com inovação e ética.
        </h1>
      </div>
    </div>
    <nav style={{ textAlign: "center", marginTop: "1rem" }}>
      <a href="#about" style={linkStyle}>Sobre Nós</a>
      <a href="#services" style={linkStyle}>Áreas de Atuação</a>
      <a href="#contact" style={linkStyle}>Contato</a>
    </nav>
  </header>
);

export default Header;