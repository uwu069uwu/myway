"use client"

import { useState } from "react"
import { Menu, X, Moon, Sun } from "lucide-react"
import Home from "@/components/pages/home"
import CarsList from "@/components/pages/cars-list"
import Contact from "@/components/pages/contact"

export default function Page() {
  const [currentPage, setCurrentPage] = useState("home")
  const [isDark, setIsDark] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div
              onClick={() => setCurrentPage("home")}
              className="cursor-pointer text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent"
            >
              MyWay
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setCurrentPage("home")}
                className={`transition-colors ${currentPage === "home" ? "text-blue-600 font-semibold" : "hover:text-blue-600"}`}
              >
                Главная
              </button>
              <button
                onClick={() => setCurrentPage("cars")}
                className={`transition-colors ${currentPage === "cars" ? "text-blue-600 font-semibold" : "hover:text-blue-600"}`}
              >
                Автомобили
              </button>
              <button
                onClick={() => setCurrentPage("contact")}
                className={`transition-colors ${currentPage === "contact" ? "text-blue-600 font-semibold" : "hover:text-blue-600"}`}
              >
                Контакты
              </button>
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-background border-t border-border">
              <div className="px-4 py-3 space-y-3">
                <button
                  onClick={() => {
                    setCurrentPage("home")
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full text-left py-2 hover:text-blue-600 transition-colors"
                >
                  Главная
                </button>
                <button
                  onClick={() => {
                    setCurrentPage("cars")
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full text-left py-2 hover:text-blue-600 transition-colors"
                >
                  Автомобили
                </button>
                <button
                  onClick={() => {
                    setCurrentPage("contact")
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full text-left py-2 hover:text-blue-600 transition-colors"
                >
                  Контакты
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="min-h-[calc(100vh-80px)]">
          {currentPage === "home" && <Home onNavigate={setCurrentPage} />}
          {currentPage === "cars" && <CarsList onNavigate={setCurrentPage} />}
          {currentPage === "contact" && <Contact />}
        </main>
      </div>
    </div>
  )
}
