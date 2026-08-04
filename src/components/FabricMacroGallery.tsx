import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';

export const FabricMacroGallery: React.FC = () => {
  const macroItems = [
    {
      title: 'Футер 3-х нитка 380г (Начес)',
      desc: 'Макросъемка плотности и нескатывающейся структуры полотна с обратной стороны.',
      img: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
      badge: 'Премиум Пенье'
    },
    {
      title: 'Объемная 3D-Вышивка нитями Madeira',
      desc: 'Высокая плотность стежков. Не теряет форму после 50+ стирок.',
      img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
      badge: 'Немецкие нити'
    },
    {
      title: '100% Чесаный хлопок (Кулирная гладь 240g)',
      desc: 'Гладкая поверхность для идеального нанесения трафаретной шелкографии.',
      img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
      badge: 'Плотный Оверсайз'
    },
    {
      title: 'Мембрана Рип-стоп и Softshell 3-ply',
      desc: 'Влаго- и ветрозащитная ткань с водоотталкивающей пропиткой.',
      img: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
      badge: 'Защита 5000/5000'
    }
  ];

  const [activeItem, setActiveItem] = useState(macroItems[0]);

  return (
    <section className="py-16 bg-[#0b0f17] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Макро-визуализация полотен и вышивки</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Качество швов, штрихов и нитей крупным планом
          </h2>
          <p className="text-sm text-gray-300">
            Рассмотрите структуру турецкого хлопкового полотна Пенье и детализацию вышивки до каждого стежка.
          </p>
        </div>

        {/* Interactive Macro Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main Large Zoom Viewport */}
          <div className="lg:col-span-7 glass-panel p-4 rounded-2xl border border-gray-700 relative overflow-hidden group">
            <div className="relative h-[360px] sm:h-[420px] rounded-xl overflow-hidden">
              <img
                src={activeItem.img}
                alt={activeItem.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-transparent to-transparent opacity-90"></div>

              <div className="absolute top-4 left-4 bg-orange-500 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow">
                {activeItem.badge}
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-4 glass-panel rounded-xl border border-white/10 space-y-1">
                <h3 className="font-extrabold text-base text-white">{activeItem.title}</h3>
                <p className="text-xs text-gray-300">{activeItem.desc}</p>
              </div>
            </div>
          </div>

          {/* Side Thumbnail List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Выберите деталь для осмотра:</div>
            {macroItems.map((item, idx) => {
              const isSelected = activeItem.title === item.title;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveItem(item)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center gap-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-500/20 border-orange-500 ring-1 ring-orange-500/50'
                      : 'bg-[#161b22] border-gray-800 hover:bg-gray-800'
                  }`}
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-gray-700">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-white leading-snug">{item.title}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
