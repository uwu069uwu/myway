"use client"

import { useState } from "react"
import { ArrowLeft, MapPin, Fuel, Gauge, Cog, Palette, ChevronLeft, ChevronRight } from "lucide-react"

interface Car {
  id: number
  brand: string
  model: string
  year: number
  price: number
  image: string
  images?: string[]
  mileage: number
  fuel: string
  transmission: string
  engine: string
  color: string
  description: string
  features: string[]
  rimColors?: string[]
  interiorColors?: string[]
  bodyColors?: string[]
}

interface CarDetailProps {
  car: Car
  onBack: () => void
  onContactClick?: () => void
}

export default function CarDetail({ car, onBack, onContactClick }: CarDetailProps) {
  const [selectedRimColor, setSelectedRimColor] = useState(car.rimColors?.[0] || "")
  const [selectedInteriorColor, setSelectedInteriorColor] = useState(car.interiorColors?.[0] || "")
  const [selectedBodyColor, setSelectedBodyColor] = useState(car.bodyColors?.[0] || car.color)
  const [mainImageIndex, setMainImageIndex] = useState(0)

  const carImages = car.images || [car.image]

  const handleNextImage = () => {
    setMainImageIndex((prev) => (prev + 1) % carImages.length)
  }

  const handlePrevImage = () => {
    setMainImageIndex((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Назад к каталогу
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Image Gallery */}
        <div className="lg:col-span-1 space-y-3">
          {/* Main Image with Navigation */}
          <div className="relative group">
            <img
              src={carImages[mainImageIndex] || "/placeholder.svg"}
              alt={`${car.brand} ${car.model}`}
              className="w-full rounded-lg object-cover h-64"
            />
            {carImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-4 gap-2">
            {carImages.map((img, idx) => (
              <img
                key={idx}
                src={img || "/placeholder.svg"}
                alt={`Gallery ${idx + 1}`}
                onClick={() => setMainImageIndex(idx)}
                className={`w-full rounded-md object-cover h-16 cursor-pointer transition-all border-2 ${
                  mainImageIndex === idx ? "border-blue-600" : "border-border hover:opacity-75"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">
              {car.brand} {car.model}
            </h1>
            <p className="text-muted-foreground flex items-center gap-1">
              <MapPin size={16} /> Узбекистан
            </p>
          </div>

          {/* Price */}
          <div className="bg-muted/50 rounded-lg p-4 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Цена</div>
            <div className="text-3xl font-bold text-blue-600">{(car.price / 1000000).toFixed(1)} млн сўм</div>
          </div>

          {/* Key Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-background border border-border rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Cog size={14} />
                Двигатель
              </div>
              <div className="font-semibold text-sm">{car.engine}</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Gauge size={14} />
                Коробка
              </div>
              <div className="font-semibold text-sm">{car.transmission}</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Fuel size={14} />
                Топливо
              </div>
              <div className="font-semibold text-sm">{car.fuel}</div>
            </div>
            <div className="bg-background border border-border rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <Palette size={14} />
                Цвет кузова
              </div>
              <div className="font-semibold text-sm">{selectedBodyColor}</div>
            </div>
          </div>

          {(car.rimColors || car.interiorColors || car.bodyColors) && (
            <div className="space-y-4 bg-muted/30 rounded-lg p-4 border border-border">
              <h3 className="text-base font-semibold">Персонализация</h3>

              {/* Body Color Selection */}
              {car.bodyColors && car.bodyColors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Palette size={16} className="text-blue-600" />
                    <label className="font-medium text-sm">Цвет машины</label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {car.bodyColors.map((bodyColor) => (
                      <button
                        key={bodyColor}
                        onClick={() => setSelectedBodyColor(bodyColor)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-all border-2 ${
                          selectedBodyColor === bodyColor
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-border bg-background hover:bg-muted"
                        }`}
                      >
                        {bodyColor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Rim Color Selection */}
              {car.rimColors && car.rimColors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Palette size={16} className="text-blue-600" />
                    <label className="font-medium text-sm">Цвет дисков</label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {car.rimColors.map((rimColor) => (
                      <button
                        key={rimColor}
                        onClick={() => setSelectedRimColor(rimColor)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-all border-2 ${
                          selectedRimColor === rimColor
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-border bg-background hover:bg-muted"
                        }`}
                      >
                        {rimColor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Interior Color Selection */}
              {car.interiorColors && car.interiorColors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Palette size={16} className="text-blue-600" />
                    <label className="font-medium text-sm">Цвет салона</label>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {car.interiorColors.map((interiorColor) => (
                      <button
                        key={interiorColor}
                        onClick={() => setSelectedInteriorColor(interiorColor)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-all border-2 ${
                          selectedInteriorColor === interiorColor
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-border bg-background hover:bg-muted"
                        }`}
                      >
                        {interiorColor}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-base font-semibold">Описание</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{car.description}</p>
          </div>

          <button
            onClick={onContactClick}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Связаться с нами
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-12 space-y-4">
        <h3 className="text-xl font-bold">Особенности и опции</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {car.features.map((feature, idx) => (
            <div key={idx} className="bg-muted/50 rounded-lg p-3 border border-border text-center">
              <p className="text-xs font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
