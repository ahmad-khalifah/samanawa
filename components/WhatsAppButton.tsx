// components/WhatsAppButton.tsx
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = "2348029756403"; 
  const message = "Hello Samanawa, I would like to request a quote for an energy system.";

  return (
    <a 
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center group"
      aria-label="Chat with Samanawa on WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out whitespace-nowrap font-medium text-sm">
        Chat with Samanawa
      </span>
    </a>
  );
}