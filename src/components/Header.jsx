import React, { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('RU');
  const [selectedCurrency, setSelectedCurrency] = useState('USD ($)');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Отслеживаем скролл для стилизации шапки при прокрутке
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const popularDestinations = [
    { title: 'Озеро Иссык-Куль', desc: 'Жемчужина Тянь-Шаня, пляжи и ущелья', icon: '🌊' },
    { title: 'Озеро Сон-Куль', desc: 'Высокогорное озеро и жизнь в юртах', icon: '🏕️' },
    { title: 'Нацпарк Ала-Арча', desc: 'Трекинг и альпинизм в получасе от Бишкека', icon: '🏔️' },
    { title: 'Алтын-Арашан', desc: 'Горячие источники и альпийские луга', icon: '♨️' },
    { title: 'Город Ош и Сулайман-Тоо', desc: 'Древний город на Великом Шелковом пути', icon: '🕌' },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50 font-sans transition-all duration-300">
      {/* 1. ВЕРХНИЙ ИНФО-БАР (Top Bar) */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          {/* Контакты и быстрый связыватель */}
          <div className="flex items-center space-x-6">
            <a
              href="https://wa.me/996555123456"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors"
            >
              {/* WhatsApp Icon */}
              <svg className="w-4 h-4 fill-current text-emerald-500" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>+996 (555) 123-456</span>
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline text-slate-400">
              📍 Бишкек, Кыргызстан
            </span>
          </div>

          {/* Языки и Валюта */}
          <div className="flex items-center space-x-4">
            {/* Выбор валюты */}
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-transparent text-slate-300 hover:text-white cursor-pointer focus:outline-none text-xs"
            >
              <option value="USD ($)" className="bg-slate-900 text-white">USD ($)</option>
              <option value="KGS (с)" className="bg-slate-900 text-white">KGS (сом)</option>
              <option value="RUB (₽)" className="bg-slate-900 text-white">RUB (₽)</option>
              <option value="EUR (€)" className="bg-slate-900 text-white">EUR (€)</option>
            </select>

            <span className="text-slate-600">|</span>

            {/* Выбор языка */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 hover:text-white transition-colors"
              >
                <span>{selectedLang}</span>
                <svg className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-24 bg-slate-800 rounded-lg shadow-xl py-1 border border-slate-700 z-50">
                  {['RU', 'EN', 'KG'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLang(lang);
                        setIsLangOpen(false);
                      }}
                      className="block w-full text-left px-4 py-1.5 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    >
                      {lang === 'RU' && '🇷🇺 РУС'}
                      {lang === 'EN' && '🇬🇧 ENG'}
                      {lang === 'KG' && '🇰🇬 КЫР'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* 2. ОСНОВНАЯ ШАПКА (Main Header) */}
      <div className={`transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-900 border-b border-slate-100'
          : 'bg-white py-4 text-slate-800 border-b border-slate-100'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

          {/* ЛОГОТИП */}
          <a href="#" className="flex items-center space-x-2 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              {/* Иконка гор */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.5 19.5l15-15m-15 0l15 15M3 13.5l6.75-6.75L14.25 12l4.5-4.5L21 10.5" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 20h18M5 16l4-5 3 3 5-6 4 5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                NOMAD<span className="text-emerald-600">KG</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-slate-500 font-semibold mt-0.5">
                Travel & Adventures
              </span>
            </div>
          </a>

          {/* КНОПКА ЗАБРОНИРОВАТЬ (На десктопе слева от меню как на референсе) */}
          <a
            href="#book"
            className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-full bg-slate-900 hover:bg-emerald-600 text-white font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-emerald-500/25 active:scale-95"
          >
            <span>Забронировать</span>
          </a>

          {/* НАВИГАЦИЯ (Десктоп) */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
              Главная
            </a>

            {/* Выпадающее меню "Локации" */}
            <div
              className="relative"
              onMouseEnter={() => setIsDestinationsOpen(true)}
              onMouseLeave={() => setIsDestinationsOpen(false)}
            >
              <button className="flex items-center space-x-1 text-slate-700 hover:text-emerald-600 py-2 transition-colors">
                <span>Локации</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${isDestinationsOpen ? 'rotate-180 text-emerald-600' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega Dropdown */}
              {isDestinationsOpen && (
                <div className="absolute top-full -left-12 w-96 bg-white rounded-2xl shadow-2xl p-4 border border-slate-100 grid gap-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-1">
                    Популярные места
                  </div>
                  {popularDestinations.map((dest, idx) => (
                    <a
                      key={idx}
                      href={`#${dest.title}`}
                      className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">{dest.icon}</span>
                      <div>
                        <div className="text-sm font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
                          {dest.title}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1">
                          {dest.desc}
                        </div>
                      </div>
                    </a>
                  ))}
                  <div className="pt-2 border-t border-slate-100 mt-1">
                    <a href="#all-destinations" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center justify-center space-x-1 py-1">
                      <span>Смотреть все локации Кыргызстана</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a href="#tours" className="text-slate-700 hover:text-emerald-600 transition-colors">
              Туры
            </a>
            <a href="#guide" className="text-slate-700 hover:text-emerald-600 transition-colors">
              Гайд
            </a>
            <a href="#about" className="text-slate-700 hover:text-emerald-600 transition-colors">
              О нас
            </a>
          </nav>

          {/* ПОИСКОВАЯ СТРОКА (Desktop) */}
          <div className="hidden lg:flex items-center relative flex-1 max-w-xs">
            <input
              type="text"
              placeholder="Поиск тура или локации..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/80 text-slate-800 placeholder-slate-400 text-xs rounded-full pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all border border-transparent focus:border-emerald-200"
            />
            <button className="absolute right-3 text-slate-400 hover:text-emerald-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* МОБИЛЬНАЯ КНОПКА МЕНЮ */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 3. МОБИЛЬНОЕ ВЫПЕДАЮЩЕЕ МЕНЮ (Mobile Menu) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">

          {/* Мобильный поиск */}
          <div className="relative">
            <input
              type="text"
              placeholder="Поиск по сайту..."
              className="w-full bg-slate-100 text-slate-800 text-sm rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button className="absolute right-3 top-3 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Ссылки навигации */}
          <div className="flex flex-col space-y-3 font-medium text-slate-700">
            <a href="#" className="text-emerald-600 font-semibold py-1">Главная</a>

            {/* Аккордеон локаций */}
            <div>
              <button
                onClick={() => setIsDestinationsOpen(!isDestinationsOpen)}
                className="flex items-center justify-between w-full py-1 text-slate-700 font-medium"
              >
                <span>Локации</span>
                <svg className={`w-4 h-4 transition-transform ${isDestinationsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isDestinationsOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 border-emerald-100">
                  {popularDestinations.map((dest, idx) => (
                    <a key={idx} href={`#${dest.title}`} className="block text-sm text-slate-600 hover:text-emerald-600 py-1">
                      {dest.icon} {dest.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#tours" className="py-1 hover:text-emerald-600">Туры</a>
            <a href="#guide" className="py-1 hover:text-emerald-600">Гайд по КР</a>
            <a href="#about" className="py-1 hover:text-emerald-600">О нас</a>
          </div>

          {/* Мобильная кнопка CTA */}
          <div className="pt-2">
            <a
              href="#book"
              className="block w-full text-center py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-600/30 active:scale-95 transition-transform"
            >
              Забронировать тур
            </a>
          </div>

        </div>
      )}
    </header>
  );
}