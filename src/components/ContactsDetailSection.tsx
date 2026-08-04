import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useGeo } from '../context/GeoContext';

export const ContactsDetailSection: React.FC = () => {
  const { currentCity } = useGeo();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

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
            <MapPin className="w-3.5 h-3.5" />
            <span>Контакты производства и офисов</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Свяжитесь с отделом B2B-продаж
          </h2>
          <p className="text-sm text-gray-300">
            Мы работаем ежедневно с 9:00 до 20:00. Приезжайте на производство или запросите выезд курьера.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Contact Details Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Швейный цех и офис {currentCity.inCity}:</div>
                    <div className="font-bold text-base text-white mt-0.5">{currentCity.factoryAddress}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Телефон отдел B2B:</div>
                    <a href={`tel:${currentCity.phone.replace(/[^0-9+]/g, '')}`} className="font-bold text-lg text-emerald-400 hover:underline block mt-0.5">
                      {currentCity.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Электронная почта:</div>
                    <div className="font-bold text-base text-white mt-0.5">b2b@benchmerch.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-800 text-gray-300 flex items-center justify-center font-bold flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Режим работы:</div>
                    <div className="font-bold text-sm text-gray-200 mt-0.5">Пн – Пт: 09:00 – 20:00 | Сб: 10:00 – 16:00</div>
                  </div>
                </div>
              </div>

              {/* Direct Messenger Buttons */}
              <div className="pt-4 border-t border-gray-800 flex gap-3">
                <a
                  href="https://t.me/benchmerch"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-3 rounded-xl shadow transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Написать в Telegram</span>
                </a>
                <a
                  href="https://wa.me/74951208895"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Написать в WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* On-Page Direct Feedback Form */}
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border border-gray-700 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-orange-400" />
              <span>Задать вопрос менеджеру производства</span>
            </h3>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ваше имя:</label>
                  <input
                    type="text"
                    required
                    placeholder="Алексей"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Телефон или мессенджер:</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ваш вопрос или описание тиража:</label>
                  <textarea
                    rows={3}
                    placeholder="Здравствуйте! Нужен расчет 150 худи с вышивкой..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Отправить сообщение</span>
                </button>
              </form>
            ) : (
              <div className="p-6 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40 text-xs text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="font-bold text-sm text-white">Спасибо, {name}!</div>
                <div>Ваше сообщение принято. Старший менеджер свяжется с вами на {phone} в течение 5 минут.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
