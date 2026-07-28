import React from 'react';
// Импорт Swiper компонентов и модулей
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';

// Импорт стилей Swiper
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// -------------------------------------------------------------
// MOCK DATA (Имитация ответа с бэкенда)
// -------------------------------------------------------------
const mockBanners = [
  {
    id: 1,
    badge: 'KG',
    title: 'KG EXPLORE',
    description: 'Откройте для себя захватывающие пейзажи Кыргызстана: от величественных гор Тянь-Шаня до высокогорных озер и ночей в традиционных юртах.',
    primaryBtnText: 'Запланировать тур',
    primaryBtnLink: '#book',
    secondaryBtnText: 'Популярные места',
    secondaryBtnLink: '#destinations',
    // Качественное фото Кыргызстана (Иссык-Куль / Горы)
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1920&auto=format&fit=crop',
  },
  {
    id: 2,
    badge: 'KG',
    title: 'SON-KUL',
    description: 'Ощутите настоящее кочевое гостеприимство на озере Сон-Куль. Конные прогулки, свежий кумыс и звездное небо высоко в горах.',
    primaryBtnText: 'Выбрать тур',
    primaryBtnLink: '#tours',
    secondaryBtnText: 'Узнать подробнее',
    secondaryBtnLink: '#about-sonkul',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920&auto=format&fit=crop',
  },
  {
    id: 3,
    badge: 'KG',
    title: 'ALA-ARCHA',
    description: 'Приключения совсем рядом с Бишкеком. Трекинг по живописным ущельям, водопадам и альпийским вершинам Нацпарка Ала-Арча.',
    primaryBtnText: 'Маршруты трекинга',
    primaryBtnLink: '#routes',
    secondaryBtnText: 'Связаться с гидом',
    secondaryBtnLink: '#contact',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1920&auto=format&fit=crop',
  }
];

export default function HeroBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
      {/* Главный контейнер с закруглением как на референсе */}
      <div className="relative w-full h-[520px] sm:h-[580px] md:h-[620px] rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl">

        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Navigation]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          loop={true}
          className="w-full h-full hero-swiper"
        >
          {mockBanners.map((slide) => (
            <SwiperSlide key={slide.id} className="relative w-full h-full">

              {/* ФОНОВОЕ ИЗОБРАЖЕНИЕ */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* ГРАДИЕНТНЫЙ ОВЕРЛЕЙ (Для читаемости текста) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

              {/* КОНТЕНТ СЛАЙДА (Выравнивание по центру/слева) */}
              <div className="relative z-10 w-full h-full flex flex-col justify-end pb-12 sm:pb-16 px-6 sm:px-12 md:px-16 max-w-4xl">

                {/* ЗАГОЛОВОК С БЕЙДЖЕМ */}
                <div className="flex items-baseline space-x-2 mb-3">
                  <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-wider uppercase leading-none drop-shadow-md">
                    {slide.title}
                  </h1>
                  {slide.badge && (
                    <span className="text-lg sm:text-2xl font-bold text-white/80 tracking-normal">
                      {slide.badge}
                    </span>
                  )}
                </div>

                {/* ОПИСАНИЕ */}
                <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mb-8 leading-relaxed font-light drop-shadow">
                  {slide.description}
                </p>

                {/* КНОПКИ ДЕЙСТВИЯ */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {/* Основная кнопка (Заполненная белая) */}
                  <a
                    href={slide.primaryBtnLink}
                    className="px-6 py-3 sm:px-7 sm:py-3.5 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm sm:text-base rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    {slide.primaryBtnText}
                  </a>

                  {/* Вторичная кнопка (Прозрачная с блюром) */}
                  <a
                    href={slide.secondaryBtnLink}
                    className="px-6 py-3 sm:px-7 sm:py-3.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 font-semibold text-sm sm:text-base rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    {slide.secondaryBtnText}
                  </a>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Кастомная стилизация точек пагинации (Инжектим через CSS-in-JS) */}
        <style jsx global>{`
          .hero-swiper .swiper-pagination-bullets {
            bottom: 24px !important;
          }
          .hero-swiper .swiper-pagination-bullet {
            background: rgba(255, 255, 255, 0.6) !important;
            opacity: 1;
            width: 10px;
            height: 10px;
            transition: all 0.3s ease;
          }
          .hero-swiper .swiper-pagination-bullet-active {
            background: #ffffff !important;
            width: 28px !important;
            border-radius: 5px !important;
          }
        `}</style>

      </div>
    </section>
  );
}