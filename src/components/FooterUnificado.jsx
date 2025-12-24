import React from "react";

const FooterUnificado = () => (
  <footer
    id="contact"
    style={{
      backgroundColor: "#003D3B",
      color: "#FFFFFF",
      padding: "1.5rem 2rem",
      display: "flex",
      flexDirection: "column",
      width: "95%",           // mantém respiração lateral
      maxWidth: "1200px",     // limite máximo
      margin: "0 auto",       // centraliza horizontalmente
      borderRadius: "12px",   // cantos arredondados
      boxSizing: "border-box",
    }}
  >
    {/* Área principal: Contato e frase institucional */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        width: "100%",
        minHeight: "60px",
      }}
    >
      {/* Contato à esquerda */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", margin: 0 }}>
        <p style={{ margin: 0 }}>Email: amargralice@hotmail.com</p>
        <p style={{ margin: 0 }}>Telefones: (62) 99670-4130/(34)99893 2856 </p>
      </div>

      {/* Frase institucional centralizada */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minWidth: "220px",
          margin: 0,
        }}
      >
        <p
          style={{
            margin: 0,
            textAlign: "center",
            color: "#FFFFFF",
            fontFamily: "inherit",
          }}
        >
          Agimos com responsabilidade, inovamos com propósito e cuidamos do futuro.
        </p>
      </div>
    </div>

    {/* Direitos reservados abaixo */}
    <p
      style={{
        marginTop: "1rem",
        textAlign: "center",
      }}
    >
      © 2025 Real - Reciclar Empreendimento Ambiental Ltda. Todos os direitos reservados.
    </p>

    {/* Media Queries para responsividade */}
    <style>
      {`
        @media (max-width: 768px) {
          footer#contact {
            width: 95%;
            padding: 1rem;
          }
          footer#contact > div {
            flex-direction: column !important;
            align-items: center !important;
            gap: 0.8rem;
            min-height: auto !important;
          }
          footer#contact p {
            font-size: 0.9rem !important;
          }
        }

        @media (max-width: 480px) {
          footer#contact p {
            font-size: 0.85rem !important;
          }
        }
      `}
    </style>
  </footer>
);

export default FooterUnificado;