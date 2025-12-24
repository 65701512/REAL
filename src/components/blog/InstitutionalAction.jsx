import React from "react";

const InstitutionalAction = () => {
  return (
    <section
      id="InstitutionalAction"
      style={{
        padding: "4rem 2rem",
        backgroundColor: "#f0f7f5",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "#003D3B",
        }}
      >
        Encaminhamento Institucional
      </h2>

      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto 2rem auto",
          lineHeight: 1.7,
          textAlign: "center",
        }}
      >
        O conteúdo não termina em si mesmo — ele convida à ação.
      </p>

      <ul
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          lineHeight: 1.8,
          fontSize: "1.05rem",
        }}
      >
        <li>
          <strong>Aplicação dos ODS no território:</strong> transformar
          conhecimento em projetos práticos e resultados locais.
        </li>
        <li>
          <strong>Prevenção de omissões no SINISA:</strong> garantir
          monitoramento, resposta institucional e cumprimento de normas.
        </li>
        <li>
          <strong>Fortalecimento da gestão pública ambiental:</strong>{" "}
          transparência, planejamento estruturado e engajamento comunitário.
        </li>
      </ul>

      <p
        style={{
          maxWidth: "800px",
          margin: "2rem auto 0 auto",
          lineHeight: 1.7,
          textAlign: "center",
        }}
      >
        Porque cuidar do meio ambiente é, em essência, cuidar da
        institucionalidade que o protege.
      </p>
    </section>
  );
};

export default InstitutionalAction;