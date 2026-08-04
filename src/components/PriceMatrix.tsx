import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, Layers } from 'lucide-react';

interface PriceMatrixProps {
  onOpenPdfModal: () => void;
}

export const PriceMatrix: React.FC<PriceMatrixProps> = ({ onOpenPdfModal }) => {
  const [activeTech, setActiveTech] = useState<'silk' | 'embroidery' | 'dtf'>('silk');

  const priceTiers = [
    { category: 'Футболка классика (180g)', p30: '450 ₽', p100: '390 ₽', p300: '350 ₽', p500: '290 ₽' },
    { category: 'Футболка Оверсайз (240g)', p30: '690 ₽', p100: '590 ₽', p300: '490 ₽', p500: '390 ₽' },
    { category: 'Лонгслив Пенье (220g)', p30: '890 ₽', p100: '750 ₽', p300: '650 ₽', p500: '550 ₽' },
    { category: 'Свитшот 3-х нитка (340g)', p30: '1 290 ₽', p100: '1 090 ₽', p300: '990 ₽', p500: '850 ₽' },
    { category: 'Худи Оверсайз (380g)', p30: '1 690 ₽', p100: '1 450 ₽', p300: '1 290 ₽', p500: '1 090 ₽' },
    { category: 'Жилетка утепленная', p30: '1 890 ₽', p100: '1 650 ₽', p300: '1 490 ₽', p500: '1 290 ₽' },
    { category: 'Кепка с 3D вышивкой', p30: '450 ₽', p100: '390 ₽', p300: '320 ₽', p500: '290 ₽' }
  ];

  const techDetails = {
    silk: {
      title: 'Шелкография (Трафаретная печать)',
      pros: 'Выгодна от 50 шт, идеальная яркость и стойкость 50+ стирок',
      minQty: 'от 30 шт'
    },
    embroidery: {
      title: 'Объемная 3D Вышивка нитями Madeira',
      pros: 'Выглядит премиально, не выцветает, вечный срок службы на худи и кепках',
      minQty: 'от 20 шт'
    },
    dtf: {
      title: 'DTF-Печать (High-Res)',
      pros: 'Печать мелких градиентов и сложных принтов от 1 шт',
      minQty: 'от 10 шт'
    }
  };

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            <span>💰 Прозрачные цены от производителя</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Матрица стоимости пошива и сравнение технологий нанесения
          </h2>
          <p className="text-sm text-gray-300">
            Все цены указаны с учетом базового кроя из полотна категории Пенье. Нанесение брендинга рассчитывается индивидуально.
          </p>
        </div>

        {/* Pricing Matrix Table */}
        <div className="glass-panel rounded-2xl border border-gray-800 overflow-hidden shadow-2xl mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-200">
              <thead className="bg-[#161b22] text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-800">
                <tr>
                  <th scope="col" className="px-6 py-4">Тип изделия</th>
                  <th scope="col" className="px-6 py-4 text-center">30–50 шт</th>
                  <th scope="col" className="px-6 py-4 text-center">100–299 шт</th>
                  <th scope="col" className="px-6 py-4 text-center">300–499 шт</th>
                  <th scope="col" className="px-6 py-4 text-center bg-orange-500/10 text-orange-400">500+ шт (Макс)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {priceTiers.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4 font-semibold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      {row.category}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-300 font-medium">{row.p30}</td>
                    <td className="px-6 py-4 text-center text-gray-300 font-medium">{row.p100}</td>
                    <td className="px-6 py-4 text-center text-gray-200 font-bold">{row.p300}</td>
                    <td className="px-6 py-4 text-center font-black text-emerald-400 bg-orange-500/5">{row.p500}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Print Technology Comparison UX Block */}
        <div className="p-6 bg-gray-900/60 rounded-2xl border border-gray-800 mb-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-orange-400" />
            <span>Сравнение способов брендирования логотипа:</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'silk', label: 'Шелкография' },
              { id: 'embroidery', label: '3D Вышивка' },
              { id: 'dtf', label: 'DTF-Печать' }
            ].map((tech) => (
              <button
                key={tech.id}
                onClick={() => setActiveTech(tech.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  activeTech === tech.id ? 'bg-orange-500 border-orange-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tech.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-[#161b22] rounded-xl border border-gray-800 text-xs flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="font-bold text-white text-sm mb-1">{techDetails[activeTech].title}</div>
              <div className="text-gray-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>{techDetails[activeTech].pros}</span>
              </div>
            </div>
            <div className="px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-md font-bold text-[11px]">
              Мин. тираж: {techDetails[activeTech].minQty}
            </div>
          </div>
        </div>

        {/* PDF Download Callout */}
        <div className="p-6 bg-gradient-to-r from-gray-900 via-[#161b22] to-gray-900 border border-gray-700 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold flex-shrink-0 border border-blue-500/30">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">Скачать именное КП и прайс-лист в PDF (2026)</h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Сформируем персональное КП с логотипом и реквизитами вашей компании за 5 секунд.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenPdfModal}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Сформировать и скачать КП</span>
          </button>
        </div>
      </div>
    </section>
  );
};
