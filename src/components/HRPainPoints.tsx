import React from 'react';
import { Palette, Briefcase, Clock, Truck, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface HRPainPointsProps {
  onOpenSuitcaseModal: () => void;
}

export const HRPainPoints: React.FC<HRPainPointsProps> = ({ onOpenSuitcaseModal }) => {
  const steps = [
    {
      number: '01',
      icon: Palette,
      title: '1. Согласуем макет по брендбуку',
      description: 'Бесплатно подберем крой, цвета тканей по Pantone и подготовим 3D-визуализацию мерча за 24 часа.'
    },
    {
      number: '02',
      icon: Briefcase,
      title: '2. Привезем «Чемодан с образцами»',
      description: 'Привезем в офис линейку размеров XS-4XL и образцы тканей. Сотрудники примерят вещи на месте.'
    },
    {
      number: '03',
      icon: Clock,
      title: '3. Сошьем точно в срок по договору',
      description: 'Собственные цеха в Москве и Казани. Гарантия сроков: -1% от суммы заказа за каждый день задержки.'
    },
    {
      number: '04',
      icon: Truck,
      title: '4. Доставим упакованным к двери',
      description: 'Каждое изделие упаковано в индивидуальный зип-пакет с маркировкой размера.'
    }
  ];

  return (
    <section className="py-16 bg-[#121721] border-b border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Процесс работы</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Понятный процесс от макета до доставки в ваш офис
          </h2>
          <p className="text-sm sm:text-base text-gray-300">
            Берем на себя замеры сотрудников, контроль качества пошива и соблюдение дедлайна.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition-all group relative flex flex-col justify-between"
              >
                <div>
                  {/* Step badge */}
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-black group-hover:bg-orange-500 group-hover:text-white transition-all">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-gray-700 group-hover:text-orange-500/30 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">{step.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.description}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-800/60 flex items-center gap-2 text-[11px] text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Гарантия соответствия ТЗ</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA banner */}
        <div className="mt-12 p-6 sm:p-8 bg-gradient-to-r from-orange-950/40 via-[#161b22] to-gray-900 border border-orange-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">Готовы заказать примерку перед тиражом?</h4>
            <p className="text-xs sm:text-sm text-gray-300">
              Привезем «Чемодан с образцами» тканей и размеров прямо в ваш офис.
            </p>
          </div>

          <button
            onClick={onOpenSuitcaseModal}
            className="flex-shrink-0 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all cursor-pointer whitespace-nowrap"
          >
            Заказать чемодан с образцами
          </button>
        </div>
      </div>
    </section>
  );
};
