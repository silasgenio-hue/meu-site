import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle,
  Shield,
  Settings,
  Truck,
  Phone,
  AlertTriangle,
  Clock,
  CreditCard,
  Banknote,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { ImageCarousel } from "@/components/image-carousel"
import { PriceButton } from "@/components/price-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export default function LandingPage() {
  // Número de WhatsApp e telefone
  const phoneNumber = "5511941079817"
  const displayPhoneNumber = "(11) 94107-9817"
  const whatsappMessage = "olá vi o câmbio da DUCATO no site e tenho interesse pode me ajudar?"
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`
  const phoneLink = `tel:+${phoneNumber}`

  // Lista de imagens para o carrossel
  const images = [
    {
      src: "/images/cambio-ducato-1.png",
      alt: "Câmbio Ducato 5 Marchas - Vista principal",
    },
    {
      src: "/images/cambio-ducato-2.png",
      alt: "Câmbio Ducato 5 Marchas - Vista lateral",
    },
    {
      src: "/images/cambio-ducato-3.png",
      alt: "Câmbio Ducato 5 Marchas - Vista superior",
    },
    {
      src: "/images/cambio-ducato-4.png",
      alt: "Câmbio Ducato 5 Marchas - Vista interna",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Botão flutuante do WhatsApp */}
      <FloatingWhatsApp phoneNumber={phoneNumber} message={whatsappMessage} />

      {/* Cabeçalho */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Settings className="h-6 w-6 text-green-600 rotate-45" />
            <span className="font-bold text-xl">Câmbio & Vendas</span>
          </div>
          <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button className="bg-green-600 hover:bg-green-700 rounded-full">
              <WhatsAppIcon className="mr-2 h-4 w-4 text-white" />
              WhatsApp
            </Button>
          </Link>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start lg:items-center">
              {/* Coluna da esquerda - Textos e botões */}
              <div className="space-y-6 flex flex-col justify-center lg:h-full">
                <div className="text-center lg:text-left lg:pt-0">
                  <Badge className="px-3 py-1 bg-green-100 text-green-800 hover:bg-green-100 mx-auto lg:mx-0 block lg:inline-block">
                    Especialistas em Câmbio Ducato
                  </Badge>

                  {/* Headline com alinhamento corrigido para desktop */}
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 max-w-[95%] mx-auto lg:mx-0 lg:max-w-none mt-4 leading-tight">
                    Câmbio Ducato 5 Marchas à Base de Troca com Garantia
                  </h1>

                  {/* Subheadline com alinhamento corrigido para desktop */}
                  <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-[95%] mx-auto lg:mx-0 lg:max-w-none mt-4">
                    Modelos 2.3 | 2.5 | 2.8 – Testado em bancada e pronto para rodar
                  </p>
                </div>

                {/* Botões CTA com alinhamento corrigido para desktop */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 lg:pt-2 max-w-[95%] mx-auto lg:mx-0 lg:max-w-none text-center lg:text-left">
                  <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 rounded-full w-full sm:w-auto text-sm sm:text-base"
                    >
                      <WhatsAppIcon className="mr-2 h-4 w-4 text-white" />
                      Falar no WhatsApp
                    </Button>
                  </Link>
                  <a href={phoneLink}>
                    <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto text-sm sm:text-base">
                      <Phone className="mr-2 h-4 w-4" />
                      Ligar Agora
                    </Button>
                  </a>
                </div>
              </div>

              {/* Coluna da direita - Carrossel e preço */}
              <div className="flex flex-col gap-4 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden shadow-lg bg-white p-4">
                  <ImageCarousel images={images} />
                </div>
                <PriceButton />

                {/* Aviso de não venda de peças avulsas */}
                <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 mt-2">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800">
                      <strong>Importante:</strong> Não vendemos peças avulsas. Trabalhamos apenas com câmbio completo à
                      base de troca.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Horário */}
        <section className="py-8 bg-white">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-center">
                <Card className="border-none shadow-lg w-full max-w-sm">
                  <CardContent className="pt-6">
                    <div className="flex items-start">
                      <Clock className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-lg mb-2">Horário de Funcionamento</h3>
                        <p className="text-gray-600 mb-1">Segunda a Sexta: 09h às 15h</p>
                        <p className="text-sm text-green-600 font-medium mt-3">
                          Atendimento presencial somente com agendamento prévio
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 max-w-[90%] mx-auto">
              Por que escolher nossos câmbios?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <Card className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Shield className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Garantia de 3 meses</h3>
                  <p className="text-gray-600">Segurança e tranquilidade para você</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">100% testado</h3>
                  <p className="text-gray-600">Verificado em bancada especializada</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <WhatsAppIcon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Atendimento direto</h3>
                  <p className="text-gray-600">Resposta rápida via WhatsApp</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Truck className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Sem burocracia</h3>
                  <p className="text-gray-600">Traga o seu, leve o nosso</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-shadow">
                <CardContent className="pt-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <Settings className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Consertos</h3>
                  <p className="text-gray-600">Avaliação especializada</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Problemas */}
        <section className="py-16 bg-white">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="p-8 md:p-12">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center max-w-[90%] mx-auto">
                    Problemas com o câmbio da sua Ducato?
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-start bg-gray-50 p-6 rounded-xl">
                      <div className="text-4xl mr-4">🌀</div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Marcha escapando</h3>
                        <p className="text-gray-600">
                          Problema comum que afeta a segurança e desempenho do seu veículo
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start bg-gray-50 p-6 rounded-xl">
                      <div className="text-4xl mr-4">⚙️</div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Não engata alguma marcha</h3>
                        <p className="text-gray-600">Dificulta a condução e limita o uso do seu veículo</p>
                      </div>
                    </div>

                    <div className="flex items-start bg-gray-50 p-6 rounded-xl">
                      <div className="text-4xl mr-4">🔧</div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Arranhando ao trocar</h3>
                        <p className="text-gray-600">Sinal de desgaste interno que pode piorar com o tempo</p>
                      </div>
                    </div>

                    <div className="flex items-start bg-gray-50 p-6 rounded-xl">
                      <div className="text-4xl mr-4">🔊</div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Barulhos internos</h3>
                        <p className="text-gray-600">Indicam problemas que podem agravar rapidamente</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 p-6 bg-green-50 rounded-xl border border-green-100">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                      <p className="text-lg text-gray-800">
                        Se você enfrenta algum desses sintomas, temos o câmbio certo à base de troca, testado e
                        funcionando.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Local */}
        <section className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 max-w-[90%] mx-auto">
                Câmbio Ducato 2.3 | 2.5 | 2.8 – Atendimento especializado em diversas cidades de SP
              </h2>

              <div className="bg-gradient-to-br from-green-50 to-white p-8 md:p-10 rounded-3xl shadow-lg border border-green-100">
                <div className="space-y-6">
                  <p className="text-lg leading-relaxed">
                    Na Câmbio & Vendas, somos especialistas em câmbios para vans. Trabalhamos com câmbios da Ducato 5
                    marchas dos motores 2.3, 2.5 e 2.8 de todos os anos.
                  </p>

                  <div className="py-4 px-6 bg-white rounded-xl shadow-sm">
                    <p className="text-lg font-medium">
                      Nosso atendimento é voltado para todo o estado de São Paulo, com destaque para as cidades de:{" "}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {[
                        "Campinas",
                        "São José dos Campos",
                        "Limeira",
                        "Guarulhos",
                        "Jundiaí",
                        "Osasco",
                        "Sorocaba",
                        "São Paulo",
                      ].map((city) => (
                        <Badge key={city} variant="secondary" className="text-sm py-1 px-3 bg-gray-100">
                          {city}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Se você está em alguma dessas regiões e precisa de um câmbio funcionando, fale conosco direto pelo
                    WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-green-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 max-w-[90%] mx-auto">
                Fale com um especialista agora mesmo
              </h2>
              {/* Texto do CTA com largura máxima para mobile */}
              <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-[85%] mx-auto">
                Tire suas dúvidas e verifique a disponibilidade para o modelo da sua van
              </p>
              <div className="flex justify-center">
                <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-white text-green-600 hover:bg-gray-100 text-sm sm:text-lg h-12 sm:h-14 px-4 sm:px-6 md:px-8 rounded-full"
                  >
                    <WhatsAppIcon className="mr-2 h-5 w-5 text-green-600" />
                    <span className="whitespace-nowrap">Verificar disponibilidade</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="px-2">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-6 w-6 text-green-400 rotate-45" />
            <span className="font-bold text-xl">Câmbio & Vendas</span>
              </div>
              <p className="text-gray-400 max-w-md mb-4">
                Venda e conserto de câmbios para vans. Especialistas em câmbios Ducato 5 marchas.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">{displayPhoneNumber}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <p className="text-gray-300">Seg-Sex: 09h às 15h</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between px-2">
              <div>
                <h3 className="text-lg font-bold mb-4">Formas de Pagamento</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="bg-transparent border-gray-700 text-gray-300">
                    <CreditCard className="mr-1 h-3 w-3" />
                    Cartão de Crédito
                  </Badge>
                  <Badge variant="outline" className="bg-transparent border-gray-700 text-gray-300">
                    <CreditCard className="mr-1 h-3 w-3" />
                    Cartão de Débito
                  </Badge>
                  <Badge variant="outline" className="bg-transparent border-gray-700 text-gray-300">
                    <Banknote className="mr-1 h-3 w-3" />
                    PIX
                  </Badge>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold mb-4">Entre em contato</h3>
                <div className="flex gap-3">
                  <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <Button className="bg-green-600 hover:bg-green-700 rounded-full text-sm">
                      <WhatsAppIcon className="mr-2 h-4 w-4 text-white" />
                      Falar no WhatsApp
                    </Button>
                  </Link>
                  <a href={phoneLink}>
                    <Button
                      variant="outline"
                      className="bg-transparent border-green-600 text-green-400 hover:bg-green-900/20 rounded-full text-sm"
                    >
                      <Phone className="mr-2 h-4 w-4" />
                      Ligar
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Câmbio & Vendas. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}
