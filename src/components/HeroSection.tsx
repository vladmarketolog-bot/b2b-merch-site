import React, { useState } from 'react';
import { Briefcase, Sparkles, CheckCircle2, Palette, Eye } from 'lucide-react';
import type { PageCategory } from '../data/pagesData';
import { useGeo } from '../context/GeoContext';

interface HeroSectionProps {
  pageData: PageCategory;
  onOpenSuitcaseModal: () => void;
  onScrollToQuiz: () => void;
  onScrollToConstructor: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ pageData, onOpenSuitcaseModal, onScrollToConstructor }) => {
  const { currentCity } = useGeo();

  const h1TitleFormatted = pageData.h1Title.replace(/в Москве/g, currentCity.inCity);

  // High-res visual lookbook photos
  const lookbookPhotos = [
    { title: 'Худи Оверсайз 380g', url: pageData.heroImage },
    { title: 'Футболка Пенье 240g', url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80' },
    { title: '3D Вышивка на кепке', url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80' },
    { title: 'Утепленный жилет', url: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80' }
  ];

  const [activePhoto, setActivePhoto] = useState(lookbookPhotos[0].url);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-[#0d1117] via-[#121721] to-[#0b0f17]">
      {/* Background FX */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              <span>{pageData.badge || 'B2B Пошив одежды полного цикла'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
              {h1TitleFormatted.includes(currentCity.inCity) ? (
                <>
                  {h1TitleFormatted.split(currentCity.inCity)[0]}
                  <span className="text-gradient-orange">{currentCity.inCity}</span>
                  {h1TitleFormatted.split(currentCity.inCity)[1]}
                </>
              ) : (
                h1TitleFormatted
              )}
            </h1>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal border-l-4 border-orange-500 pl-4 py-1 bg-gray-900/40 rounded-r-lg">
              <strong className="text-white font-semibold">Снимем головную боль с HR и маркетологов:</strong> привезём «чемодан с образцами» тканей и размерной сеткой прямо в ваш офис {currentCity.inCity} за <span className="text-orange-400 font-bold">{currentCity.deliveryTime}</span>. Ваши сотрудники примерят модели на месте.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Собственные цеха ({currentCity.name} и Москва)</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Бесплатный образец до запуска тиража</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Шьем от 20 шт. Сроки от 5 рабочих дней</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Штраф по договору -1% за день просрочки</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onOpenSuitcaseModal}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-base px-6 py-4 rounded-xl shadow-xl shadow-orange-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0 cursor-pointer group"
              >
                <Briefcase className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Заказать чемодан с образцами в офис</span>
              </button>

              <button
                onClick={onScrollToConstructor}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm px-5 py-4 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <Palette className="w-4 h-4 text-yellow-300" />
                <span>2D Конструктор мерча</span>
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2 text-xs text-gray-400">
              <div className="flex -space-x-2">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0d1117]" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="HR Manager" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0d1117]" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Brand Manager" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#0d1117]" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Event Lead" />
              </div>
              <div>
                <span className="text-white font-bold block">500+ компаний уже доверили нам мерч</span>
                <span className="text-emerald-400 font-medium">Яндекс, VK, Сбер, Альфа-Банк, Тинькофф</span>
              </div>
            </div>
          </div>

          {/* Right Column: Enhanced Interactive Visual Showcase */}
          <div className="lg:col-span-5 relative space-y-3">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl group">
              <img
                src={activePhoto}
                alt={pageData.h1Title}
                className="w-full h-[400px] sm:h-[450px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-transparent to-transparent opacity-90"></div>

              {/* Card Badge 1 */}
              <div className="absolute top-4 left-4 glass-panel p-3 rounded-xl border border-white/10 flex items-center gap-3 animate-pulse-subtle">
                <div className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Чемодан образцов {currentCity.inCity}</div>
                  <div className="text-[10px] text-emerald-400 font-medium">Выезд за {currentCity.deliveryTime} • Бесплатно</div>
                </div>
              </div>

              {/* Card Badge 2 */}
              <div className="absolute bottom-4 right-4 left-4 glass-panel p-4 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-400">Стоимость пошива</div>
                  <div className="text-lg font-black text-white">
                    от <span className="text-orange-400">{pageData.basePrice > 0 ? pageData.basePrice : 450} ₽</span> / шт
                  </div>
                  <div className="text-[10px] text-gray-400">при тираже от {pageData.minOrder} шт.</div>
                </div>

                <button
                  onClick={onOpenSuitcaseModal}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Примерка в офис
                </button>
              </div>
            </div>

            {/* Interactive Photo Thumbnails Strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1 mr-1">
                <Eye className="w-3 h-3 text-orange-400" />
                <span>Фотогалерея:</span>
              </div>
              {lookbookPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhoto(photo.url)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                    activePhoto === photo.url ? 'border-orange-500 ring-2 ring-orange-500/40 scale-105' : 'border-gray-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
