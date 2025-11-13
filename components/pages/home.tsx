"use client"

import { ArrowRight, Car, Shield, Zap } from "lucide-react"

interface HomeProps {
  onNavigate: (page: string) => void
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="space-y-20 py-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Текст */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Найди свой идеальный{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  автомобиль
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                MyWay — ваш надежный партнер в поиске автомобиля в Ташкенте. Широкий выбор, честные цены, отличный сервис.
              </p>
            </div>
            <button
              onClick={() => onNavigate("cars")}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors text-lg"
            >
              Смотреть автомобили <ArrowRight size={20} />
            </button>
          </div>

          {/* Фото на всю ширину */}
          <img src="fotobmw.jpg" alt="" />
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">Почему выбирают MyWay?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Car,
                title: "Большой выбор",
                description: "Более 100 автомобилей в наличии от ведущих производителей",
              },
              {
                icon: Shield,
                title: "Гарантия качества",
                description: "Все автомобили проверены и готовы к дороге",
              },
              {
                icon: Zap,
                title: "Быстрый процесс",
                description: "Легкое оформление и быстрая доставка",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="bg-background border border-border rounded-xl p-8 space-y-4">
                  <Icon size={32} className="text-blue-600" />
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-12 text-white text-center space-y-6">
          <h2 className="text-4xl font-bold">Готовы найти свой автомобиль?</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Просмотрите наш полный каталог автомобилей и найдите идеальный вариант для вас.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate("cars")}
              className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Перейти в каталог <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Связаться с нами
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
