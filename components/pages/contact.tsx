"use client";

import { useState } from "react";
import { Phone, MapPin, Mail, Clock, MessageSquare, ChevronRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    try {
      const res = await fetch("/api/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus(`Спасибо, ${formData.name}! Мы свяжемся с вами в ближайшее время.`);
        setFormData({ name: "", phone: "", message: "" });
      } else {
        setStatus("Ошибка при отправке: " + (data.error || "Неизвестная ошибка"));
      }
    } catch (err: any) {
      setStatus("Ошибка при отправке: " + err.message);
    }
  };

  const galleryPhotos = [
    { id: 1, url: "/gallery-salon-exterior.jpg", alt: "Фасад салона MyWay", title: "Наш салон" },
    { id: 2, url: "/gallery-showroom-main.jpg", alt: "Основной зал выставки", title: "Главный выставочный зал" },
    { id: 3, url: "/gallery-cars-display.jpg", alt: "Выставка автомобилей", title: "Выставка премиальных автомобилей" },
    { id: 4, url: "/gallery-service-center.jpg", alt: "Сервисный центр", title: "Сервисный центр" },
    { id: 5, url: "/gallery-team-1.jpg", alt: "Команда профессионалов", title: "Наша профессиональная команда" },
    { id: 6, url: "/gallery-team-2.jpg", alt: "Консультанты салона", title: "Опытные консультанты" },
    { id: 7, url: "/gallery-office-workspace.jpg", alt: "Офисное пространство", title: "Современный офис" },
    { id: 8, url: "/gallery-customer-meeting.jpg", alt: "Встреча с клиентом", title: "Консультация с клиентом" },
    { id: 9, url: "/gallery-parking-lot.jpg", alt: "Парковка автомобилей", title: "Парковка с полным ассортиментом" },
  ];

  return (
    <div className="space-y-16 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Свяжитесь с нами</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            У вас есть вопросы? Мы здесь, чтобы помочь. Посетите наш салон или свяжитесь с нами любым удобным способом.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-8">Галерея салона</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryPhotos.map((photo) => (
            <div key={photo.id} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src={photo.url || "/placeholder.svg"}
                alt={photo.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold flex items-center gap-2">
                  {photo.title} <ChevronRight size={18} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info and Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-8">Контактная информация</h2>
            <div className="flex gap-4">
              <Phone size={24} className="text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Телефон</h3>
                <a href="tel:+998712345678" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  +998 95 014 72 14
                </a>
                <p className="text-sm text-muted-foreground mt-1">Доступно с 9:00 до 20:00</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail size={24} className="text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href="mailto:info@myway.uz" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  suleymanov_n_a@gmail.com
                </a>
                <p className="text-sm text-muted-foreground mt-1">Ответим в течение 24 часов</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin size={24} className="text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Адрес</h3>
                <p className="text-muted-foreground">
                  ул. Амира Темура, 101
                  <br />
                  Ташкент, Узбекистан 100047
                </p>
                <p className="text-sm text-muted-foreground mt-1">Салон открыт ежедневно</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock size={24} className="text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">График работы</h3>
                <p className="text-muted-foreground">
                  Пн-Пт: 09:00 - 20:00
                  <br />
                  Сб-Вс: 10:00 - 18:00
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-muted/50 rounded-xl p-8 border border-border">
            <h2 className="text-2xl font-bold mb-6">Отправить сообщение</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Ваше имя</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Телефон</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                  placeholder="+998 9X XXX-XX-XX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сообщение</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none"
                  placeholder="Ваше сообщение"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare size={18} />
                Отправить сообщение
              </button>
            </form>
            {status && <p className="mt-4 text-green-600 font-medium">{status}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
