import React, { useState } from 'react';
import { Building2, Send, MapPin } from 'lucide-react';
import { useGeo } from '../context/GeoContext';

export const AboutCompanySection: React.FC = () => {
  const { currentCity } = useGeo();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const stats = [
    { title: '7 лет', desc: 'Опыта на B2B-рынке корпоративного мерча' },
    { title: '2 цеха', desc: 'Собственные производства в Москве и Казани' },
    { title: '50+ станков', desc: 'Швейные машины Yamato и печатные станках Tajima' },
    { title: '5 000+ шт', desc: 'Ежемесячный объем выпушенной продукции' }
  ];

  const factoryPhotos = [
    { title: 'Швейный цех №1 (Москва)', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80' },
    { title: 'Печатная карусель (Шелкография)', img: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=600&q=80' },
    { title: 'Вышивальный цех Tajima', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Швейное и печатное производство полного цикла</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Мы не перекупщики. Мы контролируем каждый стежок.
          </h2>
          <p className="text-sm text-gray-300">
            Собственные раскройные, швейные и печатные мощности в Москве и Казани без посредников и скрытых наценок.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((s, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-gray-800 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-orange-400">{s.title}</div>
              <div className="text-xs text-gray-300 font-medium">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Factory Photos Showcase */}
        <div className="mb-12">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Фотогалерея швейных цехов:</div>
          <div className="grid md:grid-cols-3 gap-6">
            {factoryPhotos.map((photo, idx) => (
              <div key={idx} className="glass-panel rounded-xl overflow-hidden border border-gray-800 group">
                <div className="h-48 overflow-hidden">
                  <img src={photo.img} alt={photo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4 text-xs font-bold text-white text-center">{photo.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Book Factory Tour Form */}
        <div className="glass-panel p-8 rounded-2xl border border-gray-700 bg-gradient-to-r from-gray-900 via-[#161b22] to-gray-900 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Экскурсия в цех {currentCity.inCity}:</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">Приглашаем на очный визит в швейный цех</h3>
            <p className="text-xs text-gray-400 max-w-md">
              Покажем работу печатных каруселей, дадим потрогать все виды полотен в рулонах и выпьем кофе с мастером производства.
            </p>
          </div>

          <div className="w-full lg:w-96">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Телефон для согласования пропуска"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Записаться на экскурсию в цех</span>
                </button>
              </form>
            ) : (
              <div className="p-4 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40 text-xs text-center font-bold">
                ✓ Спасибо, {name}! Пропуск в цех забронирован. Начальник производства свяжется с вами по номеру {phone}.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
