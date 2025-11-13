"use client"

import { MapPin, Fuel, Gauge } from "lucide-react"

interface Car {
  id: number
  brand: string
  model: string
  year: number
  price: number
  image: string
  mileage: number
  fuel: string
  transmission: string
}

interface CarCardProps {
  car: Car
  onDetailsClick: () => void
}

export default function CarCard({ car, onDetailsClick }: CarCardProps) {
  return (
    <div
      className="bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-blue-600/50 transition-all group cursor-pointer"
      onClick={onDetailsClick}
    >
      <div className="relative overflow-hidden bg-muted h-56">
        <img
          src={car.image || "/placeholder.svg"}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {car.year}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-xl font-bold">
            {car.brand} {car.model}
          </h3>
          <p className="text-muted-foreground text-sm mt-1 flex items-center gap-1">
            <MapPin size={14} /> Узбекистан
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Fuel size={16} />
            <span>
              {car.fuel} • {car.transmission}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Gauge size={16} />
            <span>{car.mileage} км</span>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <div className="text-2xl font-bold text-blue-600 mb-3">{(car.price / 1000000).toFixed(1)} млн сўм</div>
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors"
            onClick={onDetailsClick}
          >
            Подробнее
          </button>
        </div>
      </div>
    </div>
  )
}
