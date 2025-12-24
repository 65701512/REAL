// src/components/ContactSection.jsx
import React from "react";

const ContactSection = () => (
  <section
    id="contact"
    style={{
      padding: "4rem 2rem",
      backgroundColor: "#005A6C",
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: "2rem",
    }}
  >
    {/* Informações de contato */}
    <div
      style={{
        flex: "1 1 300px",
        fontSize: "1rem",
        fontWeight: "500",
        color: "#FFFFFF",
      }}
    >
      <p>Email: amargralice@hotmail.com</p>
      <p>Telefones: (62) 99670-4130 - (34) 99893-2856</p>
    </div>

    {/* Card/banner com frase justificada */}
    <div
      style={{
        display: "inline-block",
        maxWidth: "500px",
        backgroundColor: "#00695c",
        padding: "1.5rem 2rem",
        borderRadius: "12px",
        textAlign: "justify",
        textJustify: "inter-word",
        fontSize: "1.1rem",
        fontWeight: "500",
        color: "#FFFFFF",
        boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
        transition: "transform 0.3s, box-shadow 0.3s",
        lineHeight: 1.5,
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.2)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 3px 6px rgba(0,0,0,0.15)";
      }}
    >
      <p style={{ margin: 0 }}>
        Agimos com responsabilidade, inovamos com propósito e cuidamos do futuro.
      </p>
    </div>
  </section>
);

export default ContactSection;