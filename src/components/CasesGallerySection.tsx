import React, { useState } from 'react';
import { Award, ChevronRight } from 'lucide-react';

interface CasesGallerySectionProps {
  onOpenSuitcaseModal: () => void;
}

export const CasesGallerySection: React.FC<CasesGallerySectionProps> = ({ onOpenSuitcaseModal }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'it' | 'banks' | 'events'>('all');

  const allCases = [
    {
      category: 'it',
      company: 'Яндекс Go',
      logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
      title: 'Зип-худи Оверсайз для сотрудников службы поддержки',
      quantity: '1 200 шт',
      days: '9 дней',
      feedback: 'Сдали тираж до новогодних праздников. Качество футера высокое, вышивка сохраняет форму после стирок.'
    },
    {
      category: 'it',
      company: 'VK Tech',
      logo: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
      title: 'Welcome-паки для новых разработчиков: футболки + бомберы',
      quantity: '450 наборов',
      days: '6 дней',
      feedback: 'Выезд с образцами сэкономил время: за полчаса подобрали размеры всему отделу прямо в офисе.'
    },
    {
      category: 'banks',
      company: 'Альфа-Банк',
      logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80',
      title: 'Утепленные жилеты со светоотражающей шелкографией',
      quantity: '800 шт',
      days: '7 дней',
      feedback: 'Точное попадание в фирменный цвет Pantone. Швы ровные, нитки не торчат.'
    },
    {
      category: 'banks',
      company: 'СберМаркет',
      logo: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
      title: 'Промо-футболки пенье 240g для курьеров и логистов',
      quantity: '2 500 шт',
      days: '10 дней',
      feedback: 'Ткань устойчива к ежедневной носке и частым стиркам. Выдержали жесткий график отгрузки.'
    },
    {
      category: 'events',
      company: 'Тинькофф Кэмп',
      logo: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=600&q=80',
      title: 'Свитшоты с объемной 3D вышивкой на груди',
      quantity: '600 шт',
      days: '5 дней',
      feedback: 'Сошили экстренную партию под выездной форум. Отличное качество посадки оверсайз.'
    },
    {
      category: 'events',
      company: 'Skillbox Ивент',
      logo: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80',
      title: 'Бейсболки и кепки с 3D-вышивкой для участников хакатона',
      quantity: '1 000 шт',
      days: '4 дня',
      feedback: 'Качественные металлические застежки и плотный козырек. Все участники были в восторге!'
    }
  ];

  const filteredCases = activeFilter === 'all'
    ? allCases
    : allCases.filter(c => c.category === activeFilter);

  const clientLogos = ['Яндекс', 'VK', 'Сбер', 'Альфа-Банк', 'Тинькофф', 'Skillbox', 'Ozon', 'X5 Group'];

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Портфолио выполненных проектов</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Реализованные тиражи для 500+ компаний
          </h2>
          <p className="text-sm text-gray-300">
            Реальные фотографии готовой одежды с логотипами и отзывы ответственных HR-директоров.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="mb-12 p-6 glass-panel rounded-2xl border border-gray-800 text-center">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Нам доверяют лидеры рынка:</div>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {clientLogos.map((logo, idx) => (
              <span key={idx} className="text-sm sm:text-base font-extrabold text-gray-300 hover:text-orange-400 transition-colors">
                {logo}
              </span>
            ))}
          </div>
        </div>

        {/* Industry Filter Tabs */}
        <div className="flex justify-center gap-2 flex-wrap mb-8">
          {[
            { id: 'all', label: 'Все кейсы' },
            { id: 'it', label: 'IT и Технологии' },
            { id: 'banks', label: 'Банки и Ритейл' },
            { id: 'events', label: 'Ивенты и Форумы' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeFilter === tab.id ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-gray-800 border border-gray-700 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((c, idx) => (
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
                  <p className="text-xs text-gray-300 italic bg-gray-900/60 p-3 rounded-lg border border-gray-800 leading-relaxed">
                    "{c.feedback}"
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={onOpenSuitcaseModal}
                  className="w-full flex items-center justify-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 py-2.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 transition-all cursor-pointer"
                >
                  <span>Запросить такой же тираж</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
