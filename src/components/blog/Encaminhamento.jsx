import React from "react";

const Encaminhamento = () => {
  return (
    <section id="Encaminhamento" style={{ padding: "4rem 2rem", backgroundColor: "#e0f2ec" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ marginBottom: "1rem" }}>Encaminhamento Institucional</h2>
        <p style={{ marginBottom: "2rem", textAlign: "justify" }}>
          “O conteúdo não termina em si mesmo — ele convida à ação.”
        </p>
        
        <div style={{ textAlign: "justify", marginBottom: "2rem" }}>
          <ol>
            <li style={{ marginBottom: "0.75rem" }}>
              Aplicação dos ODS no território: transformar conhecimento em projetos práticos e resultados locais, conectando o aprendizado aos desafios reais de cada município.
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              Prevenção de omissões no SINISA: garantir monitoramento, resposta institucional e cumprimento de normas ambientais, fortalecendo a governança e a fiscalização local.
            </li>
            <li style={{ marginBottom: "0.75rem" }}>
              Fortalecimento da gestão pública ambiental: promover transparência, planejamento estruturado e engajamento comunitário, assegurando que políticas ambientais sejam eficazes e territoriais.
            </li>
          </ol>
        </div>

        <div style={{ textAlign: "justify" }}>
          <p><strong>Função narrativa:</strong></p>
          <ul>
            <li>O leitor aprende, interage e é convocado a agir. Cada etapa do blog — desde os valores iniciais, passando pelos ODS, Mini Artigos e Interatividade — culmina na aplicação prática e na responsabilidade institucional.</li>
            <li>Este encaminhamento conecta diretamente as ações individuais e coletivas à institucionalidade, reforçando que o cuidado ambiental não é apenas pessoal, mas parte de um dever público e legal.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Encaminhamento;