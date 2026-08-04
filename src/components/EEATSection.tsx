import React, { useState } from 'react';
import { ShieldCheck, Award, CheckCircle2, Building2, ChevronRight } from 'lucide-react';

interface EEATSectionProps {
  onOpenSuitcaseModal: () => void;
}

export const EEATSection: React.FC<EEATSectionProps> = ({ onOpenSuitcaseModal }) => {
  const [activeTab, setActiveTab] = useState<'cases' | 'production'>('cases');

  const cases = [
    {
      company: 'Яндекс Go',
      logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      title: 'Зип-худи Оверсайз для сотрудников поддержки',
      quantity: '1 200 шт',
      days: '9 дней',
      feedback: 'Сдали тираж до новогодних праздников. Качество футера высокое, вышивка сохраняет форму после стирок.'
    },
    {
      company: 'VK Tech',
      logo: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
      title: 'Welcome-паки для разработчиков: футболки 240g + бомберы',
      quantity: '450 наборов',
      days: '6 дней',
      feedback: 'Выезд с образцами сэкономил время: за полчаса подобрали размеры всему отделу прямо в офисе.'
    },
    {
      company: 'Альфа-Банк',
      logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80',
      title: 'Утепленные жилеты со светоотражающей шелкографией',
      quantity: '800 шт',
      days: '7 дней',
      feedback: 'Точное попадание в фирменный цвет Pantone. Швы ровные, нитки не торчат.'
    }
  ];

  return (
    <section className="py-16 bg-[#121721] border-b border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Доказательства и качество</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Гарантии сроков, производство и кейсы
          </h2>
          <p className="text-sm text-gray-300">
            Информация о швейном оборудовании, макросъемке швов и отзывы корпоративных клиентов.
          </p>
        </div>

        {/* Guarantee Banner */}
        <div className="mb-12 p-6 sm:p-8 bg-gradient-to-r from-red-950/40 via-[#161b22] to-orange-950/30 border-2 border-red-500/40 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center font-black flex-shrink-0">
              <ShieldCheck className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded bg-red-500 text-white font-extrabold text-[10px] uppercase mb-1">
                Фиксация сроков по договору
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                Задержка от 1 дня — выплачиваем <span className="text-red-400 font-black">штраф 1% от суммы заказа за каждый день просрочки</span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-1">
                Дата поставки официально фиксируется в договоре с НДС 20%.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenSuitcaseModal}
            className="flex-shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer whitespace-nowrap"
          >
            Заказать примерку образцов
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => setActiveTab('cases')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'cases' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Реализованные кейсы
          </button>
          <button
            onClick={() => setActiveTab('production')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'production' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            Детали пошива и тканей
          </button>
        </div>

        {/* Tab 1: Case Studies Gallery */}
        {activeTab === 'cases' && (
          <div className="grid md:grid-cols-3 gap-6 animate-in fade-in">
            {cases.map((c, idx) => (
              <div key={idx} className="glass-panel rounded-2xl border border-gray-800 overflow-hidden flex flex-col justify-between group hover:border-orange-500/40 transition-all">
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img src={c.logo} alt={c.company} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-[#0d1117]/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-white border border-gray-700">
                      {c.company}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h4 className="font-bold text-base text-white leading-snug">{c.title}</h4>
                    <div className="flex gap-4 text-xs text-gray-400">
                      <span>Тираж: <strong className="text-orange-400">{c.quantity}</strong></span>
                      <span>Срок: <strong className="text-emerald-400">{c.days}</strong></span>
                    </div>
                    <p className="text-xs text-gray-300 italic bg-gray-900/60 p-3 rounded-lg border border-gray-800">
                      "{c.feedback}"
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={onOpenSuitcaseModal}
                    className="w-full flex items-center justify-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 py-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 transition-all cursor-pointer"
                  >
                    <span>Запросить такой же мерч</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Macro Fabric Quality */}
        {activeTab === 'production' && (
          <div className="grid md:grid-cols-2 gap-6 animate-in fade-in">
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-orange-400" />
                <span>Обработка швов и горловины</span>
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Японские 4-х ниточные оверлоки Yamato и бейки из 100% чесаного хлопка. Воротник сохраняет форму после 50+ стирок.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-900 p-3 rounded-lg border border-gray-800">
                  <div className="text-xs font-bold text-emerald-400">Плотность тканей</div>
                  <div className="text-xs text-gray-400">180г - 400г (Пенье)</div>
                </div>
                <div className="bg-gray-900 p-3 rounded-lg border border-gray-800">
                  <div className="text-xs font-bold text-emerald-400">Усадка полотна</div>
                  <div className="text-xs text-gray-400">не более 1.5%</div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <span>Технологии брендирования</span>
              </h4>
              <ul className="text-xs text-gray-300 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span><strong>Объемная 3D вышивка:</strong> нити Madeira (Германия)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span><strong>Премиум Шелкография:</strong> пластизолевые и водные краски</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span><strong>DTF-печать High-Res:</strong> детализация принтов от 0.1 мм</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
