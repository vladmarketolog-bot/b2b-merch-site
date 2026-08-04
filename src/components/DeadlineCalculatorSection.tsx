import React, { useState } from 'react';
import { Clock, Zap, CheckCircle2, AlertTriangle, Calendar } from 'lucide-react';

export const DeadlineCalculatorSection: React.FC = () => {
  const [eventDate, setEventDate] = useState('2026-08-05');
  const [quantity, setQuantity] = useState(100);
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const today = new Date('2026-07-30');
  const target = new Date(eventDate);
  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const isExpressPossible = diffDays >= 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Дедлайн-калькулятор под мероприятие</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Успеем ли мы сошить ваш тираж к дате ивента?
          </h2>
          <p className="text-sm text-gray-300">
            Укажите дату вашей выставки или форума — калькулятор моментально определит статус экспресс-линии цеха.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Calculator */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-gray-700 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-400" />
                  <span>1. Дата вашего мероприятия:</span>
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-400" />
                  <span>2. Планируемый тираж (шт):</span>
                </label>
                <input
                  type="number"
                  min="10"
                  max="2000"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Calculation Result Box */}
            <div className={`p-5 rounded-xl border flex items-start gap-4 ${
              isExpressPossible
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}>
              {isExpressPossible ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-red-400 flex-shrink-0" />
              )}
              <div>
                <div className="font-extrabold text-base text-white">
                  {diffDays > 0 ? `До ивента осталось ${diffDays} дн.` : 'Мероприятие сегодня'}
                </div>
                <p className="text-xs mt-1">
                  {isExpressPossible
                    ? `Успеем сошить и запечатать ${quantity} шт до ${eventDate}! Резерв цеха доступен. Штраф по договору -1% в день.`
                    : 'Срок слишком сжатый, но мы можем отгрузить готовые бланковые изделия со склада за 24 часа. Свяжитесь с цехом!'}
                </p>
              </div>
            </div>

            {/* 1-Step Form */}
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <label className="block text-xs font-semibold text-gray-300">
                  Забронировать экстренную смену цеха под вашу дату:
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    Забронировать цех за 5 минут
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40 text-xs text-center font-bold">
                ✓ Смена цеха забронирована! Мастер производства перезвонит на {phone} в течение 3 минут.
              </div>
            )}
          </div>

          {/* Turnaround Schedule Table */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>График экспресс-линии пошива</span>
              </h3>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-gray-900 rounded-lg flex justify-between items-center border border-gray-800">
                  <span className="font-semibold text-white">Малый тираж (20 - 50 шт)</span>
                  <span className="text-emerald-400 font-bold">от 3 рабочих дней</span>
                </div>
                <div className="p-3 bg-gray-900 rounded-lg flex justify-between items-center border border-gray-800">
                  <span className="font-semibold text-white">Средний тираж (50 - 200 шт)</span>
                  <span className="text-emerald-400 font-bold">от 5 рабочих дней</span>
                </div>
                <div className="p-3 bg-gray-900 rounded-lg flex justify-between items-center border border-gray-800">
                  <span className="font-semibold text-white">Крупный тираж (200+ шт)</span>
                  <span className="text-emerald-400 font-bold">от 7 рабочих дней</span>
                </div>
              </div>

              <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-[11px] text-yellow-300">
                ⚡ <strong>Условия срочности:</strong> При выполнении заказа менее чем за 3 рабочих дня действует прозрачная надбавка +20% к стоимости за ночные смены швей.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
