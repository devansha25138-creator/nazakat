import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "../data/site";

export default function WhatsAppButton() {
  const openWhatsApp = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  };

  return (
    <a
      className="whatsapp-float"
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      onClick={openWhatsApp}
      aria-label="Chat with NAZAKAT on WhatsApp"
    >
      <FaWhatsapp className="text-2xl" />
      <span className="hidden text-xs font-bold uppercase tracking-[0.12em] sm:inline">
        Chat
      </span>
    </a>
  );
}
