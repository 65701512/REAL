// src/components/Cop30.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Cop30 = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [shareOpenIndex, setShareOpenIndex] = useState(null);

  const interactiveCards = [
    {
      title: "📉 Como a injustiça tributária agrava as desigualdades?",
      content: `•	Reduzindo o poder de compra das famílias de baixa e média renda.
•	Dificultando o acesso a serviços essenciais como saúde, educação e moradia.
•	Enfraquecendo a capacidade do Estado de investir em políticas públicas inclusivas.
•	Penalizando o trabalhador formal com descontos mensais superiores ao que seria justo, mesmo com deduções legais.
`,
      color: "#3ba55d",
    },
    {
      title: "🌱 Quais os impactos ambientais indiretos",
      content: `•	Populações vulneráveis vivem em áreas com infraestrutura precária e riscos ambientais.
•	Falta de recursos para saneamento, gestão de resíduos e fiscalização ambiental.
•	Desestímulo à economia verde e à inovação sustentável.
•	Menor investimento público em políticas ambientais por falta de arrecadação justa.
`,
      color: "#1da1f2",
    },
    {
      title: "📣 Participe!",
      content: `A justiça fiscal é também justiça ambiental. Acompanhe o Blog Real-Reciclar Empreendimento Ambiental Ltda, compartilhe este conteúdo e contribua com ideias para fortalecer o ativismo técnico e institucional em prol de uma sociedade mais justa e sustentável. Conectem-se ao nosso blog e logo logo postaremos novidades interativas.`,
      color: "#f5a623",
    },
  ];

  const toggleCard = (index) => {
    setOpenIndex(openIndex === index ? null : index);
    setShareOpenIndex(null);
  };

  const toggleShareMenu = (index) => {
    setShareOpenIndex(shareOpenIndex === index ? null : index);
  };

  const shareLinks = (title) => {
    const message = `${title}\nVisite nosso site para conhecer mais curiosidades e ações ambientais: https://www.blogverdevida.com`;

    return [
      {
        name: "Facebook",
        icon: <FaFacebookF />,
        url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(message)}`,
      },
      {
        name: "Twitter",
        icon: <FaTwitter />,
        url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(window.location.href)}`,
      },
      {
        name: "WhatsApp",
        icon: <FaWhatsapp />,
        url: `https://api.whatsapp.com/send?text=${encodeURIComponent(message + " " + window.location.href)}`,
      },
      {
        name: "LinkedIn",
        icon: <FaLinkedinIn />,
        url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(message)}`,
      },
      {
        name: "Email",
        icon: <FaEnvelope />,
        url: `mailto:?subject=${encodeURIComponent("COP30 – Belém | Blog Verde Vida")}&body=${encodeURIComponent(message + "\n" + window.location.href)}`,
      },
    ];
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copiado para o clipboard!");
  };

  return (
    <section
      style={{
        padding: "4rem 2rem",
        textAlign: "center",
        background: "linear-gradient(180deg, #e0f2f1 0%, #004C40 100%)",
      }}
    >
      

<h1>🌐 ODS 10 – Redução das Desigualdades</h1>
<p style={{ maxWidth: "800px", margin: "1rem auto 3rem auto", lineHeight: 1.6 }}>
  <strong>Tributação injusta: um obstáculo à equidade social e ambiental</strong>
  <br /><br />
  A estrutura tributária brasileira, marcada por forte regressividade, penaliza os trabalhadores formais e pequenos empreendedores,
  enquanto grandes fortunas e rendas de capital são pouco tributadas. Essa distorção não apenas amplia a desigualdade social,
  como também compromete a sustentabilidade ambiental e institucional.
</p>

      <h2 style={{ marginBottom: "2rem" }}>Experimente, Questione, Compartilhe</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
        {interactiveCards.map((card, index) => (
          <div key={index} style={{ flex: "1 1 250px", maxWidth: "300px" }}>
            <button
              onClick={() => toggleCard(index)}
              style={{
                backgroundColor: card.color,
                color: "#fff",
                border: "none",
                padding: "1rem 1.5rem",
                cursor: "pointer",
                borderRadius: "8px",
                fontWeight: "600",
                width: "100%",
                marginBottom: "0.5rem",
              }}
            >
              {card.title}
            </button>

            {openIndex === index && (
              <div
                style={{
                  backgroundColor: "#ffffff",
                  padding: "1.5rem",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  marginBottom: "1rem",
                  textAlign: "left",
                }}
              >
                <p>{card.content}</p>
                <button
                  onClick={() => toggleShareMenu(index)}
                  style={{
                    marginTop: "1rem",
                    backgroundColor: "#004C40",
                    color: "#fff",
                    border: "none",
                    padding: "0.6rem 1rem",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  Compartilhar
                </button>

                {shareOpenIndex === index && (
                  <div
                    style={{
                      marginTop: "0.5rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    {shareLinks(card.title).map(({ name, icon, url }, i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          textDecoration: "none",
                          color: "#004C40",
                          fontWeight: "500",
                          padding: "0.4rem 0.6rem",
                          backgroundColor: "#e0f2f1",
                          borderRadius: "4px",
                          textAlign: "center",
                        }}
                      >
                        {icon} {name}
                      </a>
                    ))}
                    <button
                      onClick={copyLink}
                      style={{
                        padding: "0.4rem 0.6rem",
                        backgroundColor: "#b2dfdb",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      Copiar Link
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "2rem" }}>
        <Link to="/blog">
          <button
            style={{
              backgroundColor: "#004C40",
              color: "#fff",
              border: "none",
              padding: "0.8rem 1.5rem",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Voltar para o Blog
          </button>
        </Link>
      </div>

      <footer style={{ marginTop: "4rem", fontSize: "0.9rem", color: "#fff" }}>
        Blog Real - Reciclar Empreendimento Ambiental Ltda – Informação, Educação e Engajamento Ambiental |{" "}
        <a href="/" style={{ color: "#fff" }}>Visite nosso site</a>
      </footer>
    </section>
  );
};

export default Cop30;