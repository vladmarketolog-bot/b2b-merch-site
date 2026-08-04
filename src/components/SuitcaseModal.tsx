import React, { useState } from 'react';
import { X, Briefcase, Check, Clock, MapPin, Phone, User, Send, ShieldCheck } from 'lucide-react';

interface SuitcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuitcaseModal: React.FC<SuitcaseModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    address: '',
    selectedCategories: ['Худи', 'Футболки', 'Каталог тканей Pantone'],
    date: 'Сегодня',
    time: 'В течение 2 часов'
  });

  if (!isOpen) return null;

  const categories = [
    'Футболки (Классика/Оверсайз)',
    'Худи & Зип-худи',
    'Свитшоты & Лонгсливы',
    'Жилетки & Куртки',
    'Кепки & Бейсболки',
    'Каталог тактильных тканей Pantone',
    'Образцы вышивки и 3D-печати'
  ];

  const toggleCategory = (cat: string) => {
    setFormData(prev => ({
      ...prev,
      selectedCategories: prev.selectedCategories.includes(cat)
        ? prev.selectedCategories.filter(c => c !== cat)
        : [...prev.selectedCategories, cat]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#161b22] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 p-6 flex justify-between items-start text-white relative">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/20 text-xs font-semibold text-white mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Бесплатный сервисный выезд</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">Заказ «Чемодана с образцами» в офис</h3>
            <p className="text-xs sm:text-sm text-orange-100 mt-1">
              Привезем тестовый набор одежды всех размеров и образцы брендирования за 2 часа.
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
        <div className="p-6">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Category selection */}
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  1. Что положить в чемодан образцов?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
                  {categories.map((cat) => {
                    const isChecked = formData.selectedCategories.includes(cat);
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => toggleCategory(cat)}
                        className={`text-left p-2.5 rounded-lg border text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-orange-500/20 border-orange-500 text-orange-300'
                            : 'bg-gray-800/60 border-gray-700 text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <span>{cat}</span>
                        <div className={`w-4 h-4 rounded flex items-center justify-center border ${isChecked ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-600'}`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Details */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ваше имя / Должность (HR / Маркетолог)</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="Анна, HR-директор"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Телефон для связи (Telegram/WhatsApp)</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 000-00-00"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Компания и адрес офиса в Москве/СПб</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="ООО Яндекс, ул. Льва Толстого 16"
                      value={formData.address}
                      onChange={e => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Желаемое время выезда</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <select
                      value={formData.time}
                      onChange={e => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none cursor-pointer"
                    >
                      <option value="В течение 2 часов">Срочно за 2 часа (Сегодня)</option>
                      <option value="Завтра с 10:00 до 14:00">Завтра первой половиной дня</option>
                      <option value="Завтра с 14:00 до 18:00">Завтра второй половиной дня</option>
                      <option value="Согласовать время по телефону">Уточнить по телефону</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-800 flex items-center justify-between flex-wrap gap-4">
                <div className="text-[11px] text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Выезд курьера-эксперта бесплатный и ни к чему не обязывает</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Вызвать курьера с образцами</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 animate-bounce">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <h4 className="text-2xl font-bold text-white">Заявка на чемодан образцов принята!</h4>

              <p className="text-sm text-gray-300 max-w-md mx-auto">
                Наш менеджер по работе с B2B-клиентами уже собирает комплект образцов и перезвонит вам на номер <strong className="text-orange-400">{formData.phone}</strong> в течение 5 минут для подтверждения пропуска.
              </p>

              <div className="p-4 bg-gray-900 rounded-xl border border-gray-800 text-xs text-left max-w-md mx-auto space-y-1">
                <div className="text-gray-400">В состав вашего набора вошли:</div>
                <div className="font-semibold text-emerald-400">{formData.selectedCategories.join(', ')}</div>
                <div className="text-gray-400 pt-1">Адрес доставки: <span className="text-white">{formData.address || 'Офис компании'}</span></div>
              </div>

              <button
                onClick={() => {
                  setStep('form');
                  onClose();
                }}
                className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                Вернуться к сайту
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
