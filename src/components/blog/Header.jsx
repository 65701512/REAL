import React from "react";

const Header = () => {
  return (
    <header style={{ padding: "1rem", backgroundColor: "#004d40", color: "#fff" }}>
      <nav style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {/* Link de retorno ao site */}
        <a href="/" style={{ color: "#ffcc00", fontWeight: "bold", textDecoration: "none" }}>
          ⬅ Voltar ao Site
        </a>

        {/* Navegação dentro do blog */}
        <a href="#BlogIntro" style={{ color: "#fff", textDecoration: "none" }}>Início</a>
        <a href="#ODSSection" style={{ color: "#fff", textDecoration: "none" }}>ODS em Ação</a>
        <a href="#MiniArticles" style={{ color: "#fff", textDecoration: "none" }}>Mini Artigos</a>
        <a href="#Interactivity" style={{ color: "#fff", textDecoration: "none" }}>Interatividade</a>
        <a href="#Encaminhamento" style={{ color: "#fff", textDecoration: "none" }}>Encaminhamento</a>
        <a href="#Closing" style={{ color: "#fff", textDecoration: "none" }}>Conclusão</a>
      </nav>
    </header>
  );
};

export default Header;