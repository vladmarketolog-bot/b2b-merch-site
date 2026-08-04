import React, { useState } from 'react';
import { X, Ruler, Info } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [fitType, setFitType] = useState<'oversize' | 'classic'>('oversize');

  if (!isOpen) return null;

  const oversizeSizes = [
    { size: 'XS', chest: '104-108 см', length: '68 см', sleeve: '58 см', shoulders: '52 см' },
    { size: 'S', chest: '108-112 см', length: '70 см', sleeve: '60 см', shoulders: '54 см' },
    { size: 'M', chest: '112-116 см', length: '72 см', sleeve: '62 см', shoulders: '56 см' },
    { size: 'L', chest: '116-120 см', length: '74 см', sleeve: '64 см', shoulders: '58 см' },
    { size: 'XL', chest: '120-124 см', length: '76 см', sleeve: '65 см', shoulders: '60 см' },
    { size: '2XL', chest: '124-128 см', length: '78 см', sleeve: '66 см', shoulders: '62 см' },
    { size: '3XL', chest: '128-134 см', length: '80 см', sleeve: '67 см', shoulders: '64 см' },
    { size: '4XL', chest: '134-140 см', length: '82 см', sleeve: '68 см', shoulders: '66 см' }
  ];

  const classicSizes = [
    { size: 'XS', chest: '92-96 см', length: '65 см', sleeve: '56 см', shoulders: '44 см' },
    { size: 'S', chest: '96-100 см', length: '67 см', sleeve: '58 см', shoulders: '46 см' },
    { size: 'M', chest: '100-104 см', length: '69 см', sleeve: '60 см', shoulders: '48 см' },
    { size: 'L', chest: '104-108 см', length: '71 см', sleeve: '62 см', shoulders: '50 см' },
    { size: 'XL', chest: '108-112 см', length: '73 см', sleeve: '63 см', shoulders: '52 см' },
    { size: '2XL', chest: '112-116 см', length: '75 см', sleeve: '64 см', shoulders: '54 см' },
    { size: '3XL', chest: '116-122 см', length: '77 см', sleeve: '65 см', shoulders: '56 см' },
    { size: '4XL', chest: '122-128 см', length: '79 см', sleeve: '66 см', shoulders: '58 см' }
  ];

  const currentData = fitType === 'oversize' ? oversizeSizes : classicSizes;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#161b22] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 p-6 flex justify-between items-start text-white relative">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/20 text-xs font-semibold text-white mb-2">
              <Ruler className="w-3.5 h-3.5" />
              <span>Размерная сетка для HR и сотрудников</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">Таблица замеров одежды (XS - 4XL)</h3>
            <p className="text-xs sm:text-sm text-orange-100 mt-1">
              Все параметры указаны в сантиметрах. Рассылайте удаленным сотрудникам для точного выбора!
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Fit Type Switcher */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setFitType('oversize')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                fitType === 'oversize' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              Оверсайз крой (Свободная посадка)
            </button>

            <button
              onClick={() => setFitType('classic')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                fitType === 'classic' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              Классический крой (По фигуре)
            </button>
          </div>

          {/* Table */}
          <div className="glass-panel rounded-xl border border-gray-800 overflow-hidden max-h-72 overflow-y-auto">
            <table className="w-full text-left text-xs text-gray-200">
              <thead className="bg-[#0d1117] text-gray-400 font-bold uppercase tracking-wider border-b border-gray-800 sticky top-0">
                <tr>
                  <th className="px-4 py-3">Размер</th>
                  <th className="px-4 py-3">Обхват груди</th>
                  <th className="px-4 py-3">Длина изделия</th>
                  <th className="px-4 py-3">Длина рукава</th>
                  <th className="px-4 py-3">Ширина плеч</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {currentData.map((row) => (
                  <tr key={row.size} className="hover:bg-gray-800/40 transition-colors">
                    <td className="px-4 py-2.5 font-bold text-orange-400">{row.size}</td>
                    <td className="px-4 py-2.5 text-white font-medium">{row.chest}</td>
                    <td className="px-4 py-2.5 text-gray-300">{row.length}</td>
                    <td className="px-4 py-2.5 text-gray-300">{row.sleeve}</td>
                    <td className="px-4 py-2.5 text-gray-300">{row.shoulders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measurement Advice Box */}
          <div className="p-4 bg-gray-900 rounded-xl border border-gray-800 text-xs text-gray-300 space-y-1 flex items-start gap-3">
            <Info className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white mb-0.5">Инструкция для удаленных сотрудников:</div>
              <div>Измеряйте обхват груди по самым выступающим точкам портновским сантиметром. Для свободной оверсайз посадки выбирайте ваш привычный размер. При сомнениях — курьер привезет веер размеров прямо в офис!</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
