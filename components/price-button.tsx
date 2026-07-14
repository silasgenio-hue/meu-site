"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Banknote, Eye } from "lucide-react"

export function PriceButton() {
  const [showPrice, setShowPrice] = useState(false)

  return (
    <div className="w-full">
      {!showPrice ? (
        <Button
          onClick={() => setShowPrice(true)}
          variant="outline"
          className="w-full border-green-200 text-green-700 hover:bg-green-50"
        >
          <Eye className="mr-2 h-4 w-4" />
          Ver Preço
        </Button>
      ) : (
        <div className="bg-green-50 p-4 rounded-xl border border-green-100 animate-fadeIn">
          <div className="flex flex-col items-center text-center">
            <p className="text-2xl font-bold text-green-700">R$ 7.500,00</p>
            <p className="text-sm text-gray-600 mt-1">À BASE DE TROCA</p>
            <div className="flex items-center gap-3 mt-3 flex-wrap justify-center">
              <Badge variant="outline" className="bg-white">
                <CreditCard className="mr-1 h-3 w-3" />
                Cartão de Crédito
              </Badge>
              <Badge variant="outline" className="bg-white">
                <CreditCard className="mr-1 h-3 w-3" />
                Cartão de Débito
              </Badge>
              <Badge variant="outline" className="bg-white">
                <Banknote className="mr-1 h-3 w-3" />
                PIX
              </Badge>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
