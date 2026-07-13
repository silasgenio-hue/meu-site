"use client"

import Link from "next/link"
import { WhatsAppIcon } from "./whatsapp-icon"

interface FloatingWhatsAppProps {
  phoneNumber: string
  message: string
}

export function FloatingWhatsApp({ phoneNumber, message }: FloatingWhatsAppProps) {
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
        <div className="relative h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center cursor-pointer animate-float-bounce hover:animate-none group">
          <WhatsAppIcon className="h-6 w-6 text-white" />

          {/* Efeito de ondas para chamar atenção */}
          <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20"></div>
          <div className="absolute inset-0 rounded-full bg-green-400 animate-pulse opacity-10"></div>
        </div>
      </Link>

      {/* Tooltip animado que aparece periodicamente */}
      <div className="absolute bottom-16 right-0 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg animate-tooltip-bounce whitespace-nowrap pointer-events-none">
        💬 Fale conosco!
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  )
}
