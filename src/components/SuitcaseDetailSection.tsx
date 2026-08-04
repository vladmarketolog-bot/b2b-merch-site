import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Clock, Calendar, ArrowRight } from 'lucide-react';
import { useGeo } from '../context/GeoContext';

interface SuitcaseDetailSectionProps {
  onOpenSuitcaseModal: () => void;
}

export const SuitcaseDetailSection: React.FC<SuitcaseDetailSectionProps> = ({ onOpenSuitcaseModal }) => {
  const { currentCity } = useGeo();
  const [selectedSlot, setSelectedSlot] = useState('Сегодня, 14:00 - 16:00');

  const suitcaseContents = [
    { title: 'Размерная сетка XS - 4XL', desc: '4 модели худи и 3 модели футболок для точной примерки сотрудниками на месте.' },
    { title: 'Веер тканей Pantone (100+ цветов)', desc: 'Натуральные образцы хлопка Пенье (180g-240g) и футера 3-х нитки (340g-400g).' },
    { title: 'Примеры типов брендирования', desc: 'Живые образцы 3D-вышивки нитями Madeira, шелкографии и DTF-печати.' },
    { title: 'Таблица замеров в сантиметрах', desc: 'Инструкции для быстрой сборки размеров удаленных сотрудников.' }
  ];

  const timeSlots = [
    'Сегодня, 14:00 - 16:00',
    'Сегодня, 16:00 - 18:00',
    'Завтра, 10:00 - 12:00',
    'Завтра, 14:00 - 16:00'
  ];

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Сервисный выезд курьера-эксперта</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Что находится внутри «Чемодана с образцами»?
          </h2>
          <p className="text-sm text-gray-300">
            Вам больше не нужно гадать с цветом ткани и размерами по картинкам. Курьер привезет всё в ваш офис {currentCity.inCity} за <span className="text-orange-400 font-bold">{currentCity.deliveryTime}</span>.
          </p>
        </div>

        {/* Grid of Contents */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {suitcaseContents.map((item, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-gray-800 hover:border-orange-500/40 transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Time Slot Booking Widget */}
        <div className="glass-panel p-8 rounded-2xl border border-gray-700 bg-gradient-to-r from-gray-900 via-[#161b22] to-gray-900 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Выберите удобное время визита {currentCity.inCity}:</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">Забронировать выезд курьера</h3>
            <p className="text-xs text-gray-400 max-w-md">
              Выезд бесплатный и ни к чему вас не обязывает. Курьер приедет в строгом соответствии с выбранным слотом.
            </p>
          </div>

          <div className="w-full lg:w-auto space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-2 justify-center ${
                    selectedSlot === slot ? 'bg-orange-500 border-orange-500 text-white shadow-lg' : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{slot}</span>
                </button>
              ))}
            </div>

            <button
              onClick={onOpenSuitcaseModal}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-sm py-4 rounded-xl shadow-xl shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Подтвердить бронь на {selectedSlot}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
