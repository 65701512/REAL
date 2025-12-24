import React from "react";

// Função para enviar o evento ao Google Analytics (GA4)
const logShareEvent = () => {
  if (window.gtag) {
    window.gtag("event", "share_button_click", {
      event_category: "engagement",
      event_label: "COP30Page", // nome da página ou campanha
    });
  } else {
    console.warn("Google Analytics não está carregado ainda.");
  }
};

const ShareButton = () => {
  const shareUrl = "https://seudominio.com/cop30"; // URL que será compartilhada
  const shareText = "Confira a página especial sobre a COP30 em Belém! 🌎";

  const handleShare = async () => {
    try {
      if (navigator.share) {
        // API nativa de compartilhamento (funciona em mobile e alguns navegadores desktop)
        await navigator.share({
          title: "COP30 - Belém 2025",
          text: shareText,
          url: shareUrl,
        });
      } else {
        // Fallback: copia o link para a área de transferência
        await navigator.clipboard.writeText(shareUrl);
        alert("🔗 Link copiado para compartilhar!");
      }

      // Dispara o evento no Analytics
      logShareEvent();
    } catch (error) {
      console.error("Erro ao compartilhar:", error);
    }
  };

  return (
    <button
      onClick={handleShare}
      style={{
        backgroundColor: "#f5a623",
        color: "#fff",
        border: "none",
        padding: "1rem 2rem",
        cursor: "pointer",
        borderRadius: "8px",
        fontWeight: "600",
      }}
    >
      Compartilhar 🌍
    </button>
  );
};

export default ShareButton;