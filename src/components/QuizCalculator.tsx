import React, { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, Send, Zap, Gift, Package } from 'lucide-react';

export const QuizCalculator: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState('Welcome-пак (Худи + Футболка + Кепка + Шопер)');
  const [quantity, setQuantity] = useState(100);
  const [needSuitcase, setNeedSuitcase] = useState(true);
  const [messenger, setMessenger] = useState('WhatsApp');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const productPrices: Record<string, number> = {
    'Welcome-пак (Худи + Футболка + Кепка + Шопер)': 2190,
    'Спикер-пак (Бомбер + Поло + Кардхолдер)': 2690,
    'Худи (Оверсайз 380g)': 1290,
    'Футболка Оверсайз 240g': 490,
    'Футболка классика 180g': 350,
    'Свитшот 3-х нитка': 990,
    'Лонгслив': 650,
    'Жилетка утепленная': 1490
  };

  const basePrice = productPrices[selectedProduct] || 2190;
  const getDiscountPercent = (q: number) => {
    if (q >= 500) return 35;
    if (q >= 300) return 25;
    if (q >= 100) return 18;
    if (q >= 50) return 10;
    return 0;
  };

  const discount = getDiscountPercent(quantity);
  const pricePerUnit = Math.round(basePrice * (1 - discount / 100));
  const totalPrice = pricePerUnit * quantity;

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="quiz-calculator" className="py-16 bg-[#0d1117] border-y border-gray-800 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Интерактивный калькулятор сметы и Welcome-паков</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Рассчитайте стоимость отдельного изделия или готового Welcome-пака
          </h2>
          <p className="text-sm text-gray-400">
            Пройдите 4 коротких шага — получите мгновеный расчет и подарок: <strong className="text-white">бесплатный макет брендинга + каталог тактильных тканей</strong>.
          </p>
        </div>

        {/* Quiz Card Box */}
        <div className="glass-panel rounded-2xl border border-gray-700 shadow-2xl overflow-hidden relative">
          {/* Progress Bar */}
          <div className="w-full bg-gray-800 h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-emerald-400 h-2 transition-all duration-500"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            ></div>
          </div>

          <div className="p-6 sm:p-10">
            {!isSubmitted ? (
              <div>
                {/* Step indicator */}
                <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">
                    Шаг {currentStep} из 4
                  </span>

                  {/* Live price preview */}
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Ориентировочно / {selectedProduct.includes('пак') ? 'комплект' : 'шт'}:</div>
                    <div className="text-lg font-black text-emerald-400">
                      ~{pricePerUnit} ₽ <span className="text-xs text-gray-400 font-normal">(-{discount}%)</span>
                    </div>
                  </div>
                </div>

                {/* STEP 1: Product / Combo Selection */}
                {currentStep === 1 && (
                  <div className="space-y-4 animate-in fade-in">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Package className="w-5 h-5 text-orange-400" />
                      <span>1. Выберите отдельное изделие или готовый комбо-набор:</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {Object.keys(productPrices).map((p) => {
                        const isSelected = selectedProduct === p;
                        const isCombo = p.includes('пак');
                        return (
                          <button
                            key={p}
                            onClick={() => setSelectedProduct(p)}
                            className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-orange-500/20 border-orange-500 text-white shadow-lg shadow-orange-500/10'
                                : isCombo
                                ? 'bg-gradient-to-br from-orange-950/30 to-gray-900 border-orange-500/30 text-gray-200'
                                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-800'
                            }`}
                          >
                            <div>
                              {isCombo && (
                                <span className="inline-block px-2 py-0.5 rounded bg-orange-500 text-white font-extrabold text-[9px] uppercase mb-1">
                                  Выгодный комбо-сет
                                </span>
                              )}
                              <div className="font-bold text-sm leading-snug">{p}</div>
                              <div className="text-xs text-gray-400 mt-1">от {productPrices[p]} ₽</div>
                            </div>
                            <div className="mt-3 flex justify-end">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${isSelected ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-600'}`}>
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: Quantity Slider & Calculation */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-in fade-in">
                    <h3 className="text-lg font-bold text-white">2. Укажите желаемый тираж (количество комплектов / штук):</h3>

                    <div className="bg-gray-900/80 p-6 rounded-xl border border-gray-800 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-300 font-semibold">Объем тиража:</span>
                        <span className="text-3xl font-black text-orange-400">{quantity} {selectedProduct.includes('пак') ? 'наборов' : 'шт'}</span>
                      </div>

                      <input
                        type="range"
                        min="20"
                        max="1000"
                        step="10"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                      />

                      <div className="flex justify-between text-xs text-gray-400">
                        <span>20 шт (Мин.)</span>
                        <span>100 шт</span>
                        <span>300 шт</span>
                        <span>500+ шт (Макс. скидка)</span>
                      </div>
                    </div>

                    {/* Quantity Presets */}
                    <div className="flex flex-wrap gap-2">
                      {[30, 50, 100, 300, 500, 1000].map((num) => (
                        <button
                          key={num}
                          onClick={() => setQuantity(num)}
                          className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                            quantity === num ? 'bg-orange-500 border-orange-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {num} шт
                        </button>
                      ))}
                    </div>

                    {/* Real-time Calculation Summary */}
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-between flex-wrap gap-3">
                      <div>
                        <div className="text-xs text-emerald-400 font-semibold">Скидка за объем ({discount}%):</div>
                        <div className="text-xl font-bold text-white">Итоговая смета: ~{totalPrice.toLocaleString()} ₽</div>
                      </div>
                      <div className="text-xs text-gray-300">
                        Экономия: <span className="text-emerald-400 font-bold">{(basePrice * quantity - totalPrice).toLocaleString()} ₽</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Suitcase Option */}
                {currentStep === 3 && (
                  <div className="space-y-6 animate-in fade-in">
                    <h3 className="text-lg font-bold text-white">3. Нужен ли вам выезд менеджера с «Чемоданом образцов» в офис?</h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <button
                        onClick={() => setNeedSuitcase(true)}
                        className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                          needSuitcase
                            ? 'bg-orange-500/20 border-orange-500 text-white ring-2 ring-orange-500/50'
                            : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold">
                            <Zap className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-base">Да, привезите образцы в офис</span>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          Бесплатно привезём размерную сетку (XS-4XL), образцы всех плотностей тканей и примеры брендирования за 2 часа.
                        </p>
                      </button>

                      <button
                        onClick={() => setNeedSuitcase(false)}
                        className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                          !needSuitcase
                            ? 'bg-orange-500/20 border-orange-500 text-white ring-2 ring-orange-500/50'
                            : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-gray-700 text-gray-300 flex items-center justify-center font-bold">
                            <Send className="w-4 h-4" />
                          </div>
                          <span className="font-bold text-base">Нет, отправьте смету онлайн</span>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">
                          Рассчитайте смету в мессенджер или на email без выезда курьера.
                        </p>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: Messenger Lead Generation */}
                {currentStep === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in">
                    <h3 className="text-lg font-bold text-white">4. Куда отправить готовую смету и каталог тканей?</h3>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-2">Выберите удобный канал связи:</label>
                      <div className="flex gap-3">
                        {['WhatsApp', 'Telegram', 'Email'].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMessenger(m)}
                            className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              messenger === m ? 'bg-orange-500 border-orange-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        Введите ваш номер телефона ({messenger}):
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+7 (999) 000-00-00"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
                      />
                    </div>

                    {/* Bonus notification */}
                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center gap-3 text-xs text-yellow-300">
                      <Gift className="w-5 h-5 flex-shrink-0" />
                      <span>При отправке сейчас за вами бронируется <strong>бесплатная разработка макета</strong> и образцы!</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-black text-base py-4 rounded-xl shadow-xl shadow-orange-500/25 transition-all cursor-pointer"
                    >
                      <Send className="w-5 h-5" />
                      <span>Получить смету и расчет за 1 минуту</span>
                    </button>
                  </form>
                )}

                {/* Footer Controls */}
                {currentStep < 4 && (
                  <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-800">
                    <button
                      onClick={handlePrev}
                      disabled={currentStep === 1}
                      className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg border transition-all ${
                        currentStep === 1 ? 'opacity-40 cursor-not-allowed border-gray-800 text-gray-500' : 'border-gray-700 text-gray-300 hover:bg-gray-800 cursor-pointer'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Назад</span>
                    </button>

                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3 rounded-lg transition-all cursor-pointer shadow-lg shadow-orange-500/20"
                    >
                      <span>Далее</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Success Screen */
              <div className="text-center py-8 space-y-4 animate-in zoom-in-95">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-2xl font-black text-white">Расчет сформирован и отправлен в {messenger}!</h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto">
                  Смета на <strong className="text-white">{selectedProduct} ({quantity} шт)</strong> отправлена на номер <strong className="text-orange-400">{phone}</strong>.
                </p>
                {needSuitcase && (
                  <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl text-xs text-orange-300 max-w-md mx-auto">
                    Вы также выбрали опцию выезда с <strong>«Чемоданом образцов»</strong>. Менеджер согласует удобное время примерки в вашем офисе.
                  </div>
                )}
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentStep(1);
                  }}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs px-6 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Рассчитать еще один тип изделий
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
