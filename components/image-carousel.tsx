"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageCarouselProps {
  images: {
    src: string
    alt: string
  }[]
  autoSlideInterval?: number
}

export function ImageCarousel({ images, autoSlideInterval = 5000 }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)

  const prev = () => {
    setCurrentIndex((currentIndex) => (currentIndex === 0 ? images.length - 1 : currentIndex - 1))
  }

  const next = () => {
    setCurrentIndex((currentIndex) => (currentIndex === images.length - 1 ? 0 : currentIndex + 1))
  }

  // Configurar autoplay
  useEffect(() => {
    if (images.length <= 1) return

    const intervalId = setInterval(() => {
      next()
    }, autoSlideInterval)

    return () => clearInterval(intervalId)
  }, [autoSlideInterval, images.length])

  // Marcar imagens como carregadas após um tempo
  useEffect(() => {
    const timer = setTimeout(() => {
      setImagesLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Se não tiver imagens, retorna um placeholder
  if (images.length === 0) {
    return (
      <div className="h-[350px] md:h-[450px] bg-gray-200 rounded-xl flex items-center justify-center">
        <p className="text-gray-500">Sem imagens disponíveis</p>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg?height=400&width=600"}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              priority={index === 0}
              onError={() => {
                console.log(`Imagem não encontrada: ${image.src}`)
              }}
              onLoad={() => {
                console.log(`Imagem carregada: ${image.src}`)
              }}
            />
          </div>
        ))}
      </div>

      {/* Indicador de carregamento */}
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50 z-10">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Botões de navegação (apenas mostrados se tiver mais de uma imagem) */}
      {images.length > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 shadow-md hover:bg-white/90 z-20"
            onClick={prev}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Anterior</span>
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 shadow-md hover:bg-white/90 z-20"
            onClick={next}
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Próximo</span>
          </Button>

          {/* Indicadores de slides */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-green-600" : "bg-white/50"
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
