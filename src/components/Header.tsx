import React, { useState } from 'react';
import { Briefcase, MessageSquare, MapPin, ChevronDown, ShieldCheck, Menu, X, Ruler, FileCheck } from 'lucide-react';
import { useGeo, CITIES_DATA } from '../context/GeoContext';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSuitcaseModal: () => void;
  onOpenSizeGuideModal: () => void;
  onOpenCertificatesModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSuitcaseModal,
  onOpenSizeGuideModal,
  onOpenCertificatesModal
}) => {
  const { currentCity, setCityByName } = useGeo();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatalogDropdownOpen, setIsCatalogDropdownOpen] = useState(false);

  const mainNavLinks = [
    { path: '/', label: 'Главная' },
    { path: '/vyezdnaya-primerka/', label: 'Чемодан образцов' },
    { path: '/srochnyj-poshiv/', label: 'Срочно от 5 дней' },
    { path: '/goszakupki-torgi/', label: '44/223-ФЗ' },
    { path: '/kejsy/', label: 'Кейсы' },
    { path: '/o-kompanii/', label: 'О компании' },
    { path: '/kontakty/', label: 'Контакты' },
  ];

  const catalogLinks = [
    { path: '/futbolki-optom/', label: 'Футболки' },
    { path: '/longslivy-optom/', label: 'Лонгсливы' },
    { path: '/svitshoty-optom/', label: 'Свитшоты' },
    { path: '/hudi-optom/', label: 'Худи' },
    { path: '/tolstovki-optom/', label: 'Толстовки' },
    { path: '/zhiletki-optom/', label: 'Жилетки' },
    { path: '/vetrovki-kurtki-optom/', label: 'Куртки' },
    { path: '/kepki-optom/', label: 'Кепки' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0d1117]/90 backdrop-blur-md border-b border-gray-800 text-white">
      {/* Top Utility Bar */}
      <div className="bg-[#161b22] py-1.5 px-4 border-b border-gray-800 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              НДС 20% / Без НДС • ЭДО (СБИС / Диадок)
            </span>
            <button
              onClick={onOpenSizeGuideModal}
              className="flex items-center gap-1 text-gray-300 hover:text-orange-400 transition-colors cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 text-orange-400" />
              <span>Таблица замеров (Size Guide)</span>
            </button>
            <button
              onClick={onOpenCertificatesModal}
              className="flex items-center gap-1 text-gray-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Сертификаты ГОСТ / ЕАЭС</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>Регион:</span>
              <select
                value={currentCity.name}
                onChange={(e) => setCityByName(e.target.value)}
                className="bg-transparent border-none text-white text-xs font-semibold focus:ring-0 cursor-pointer"
              >
                {Object.keys(CITIES_DATA).map((cityName) => (
                  <option key={cityName} value={cityName} className="bg-[#161b22]">
                    {cityName}
                  </option>
                ))}
              </select>
            </div>

            <a href="https://t.me/benchmerch" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Telegram 24/7</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-orange-500/20">
            ББ
          </div>
          <div>
            <div className="font-extrabold text-lg tracking-tight flex items-center gap-2">
              БЭНЧ <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded border border-orange-500/30">B2B</span>
            </div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Пошив одежды & Мерч</div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {/* Catalog Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsCatalogDropdownOpen(!isCatalogDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md text-gray-200 hover:bg-gray-800 hover:text-orange-400 transition-all cursor-pointer"
            >
              <span>Каталог одежды</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isCatalogDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isCatalogDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-56 bg-[#161b22] border border-gray-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-1 text-[11px] font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-800 mb-1">
                  Моно-страницы каталога
                </div>
                {catalogLinks.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => {
                      onNavigate(item.path);
                      setIsCatalogDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-orange-500/10 hover:text-orange-400 transition-colors cursor-pointer ${
                      currentPath === item.path ? 'text-orange-500 font-bold bg-orange-500/10' : 'text-gray-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-gray-500">от 350₽</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {mainNavLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => onNavigate(link.path)}
              className={`px-3 py-2 rounded-md transition-all cursor-pointer ${
                currentPath === link.path
                  ? 'bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA & Contact Phone */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right hidden xl:block">
            <a href={`tel:${currentCity.phone.replace(/[^0-9+]/g, '')}`} className="font-bold text-sm text-white hover:text-orange-400 transition-colors block">
              {currentCity.phone}
            </a>
            <span className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              {currentCity.name}: приедем за {currentCity.deliveryTime}
            </span>
          </div>

          <button
            onClick={onOpenSuitcaseModal}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Briefcase className="w-4 h-4 animate-bounce" />
            <span>Чемодан с образцами</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800 cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#161b22] border-b border-gray-800 px-4 py-4 space-y-3">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Навигация:</div>
          <div className="grid grid-cols-2 gap-2">
            {mainNavLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 text-xs rounded-md cursor-pointer ${
                  currentPath === link.path ? 'bg-orange-500 text-white font-bold' : 'bg-gray-800 text-gray-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={() => {
                onOpenSizeGuideModal();
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 bg-gray-800 text-gray-200 text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 text-orange-400" />
              <span>Таблица замеров</span>
            </button>
            <button
              onClick={() => {
                onOpenCertificatesModal();
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 bg-gray-800 text-gray-200 text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Сертификаты</span>
            </button>
          </div>

          <div className="pt-3 border-t border-gray-800">
            <button
              onClick={() => {
                onOpenSuitcaseModal();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold text-sm py-3 rounded-xl shadow-lg cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              Заказать чемодан с образцами в {currentCity.name}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
