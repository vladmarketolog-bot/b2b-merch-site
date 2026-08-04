import React, { useState, useRef, useEffect } from 'react';
import { Upload, RotateCw, ZoomIn, Move, Download, Briefcase, Palette, Check, Sparkles, Image as ImageIcon } from 'lucide-react';
import type { PageCategory } from '../data/pagesData';

interface MerchConstructorProps {
  pageData?: PageCategory;
  onOpenSuitcaseModal: (customMockupData?: any) => void;
}

export const MerchConstructor: React.FC<MerchConstructorProps> = ({ pageData, onOpenSuitcaseModal }) => {
  const [model, setModel] = useState<'tshirt' | 'hoodie' | 'sweatshirt' | 'cap'>('hoodie');

  // Auto-switch constructor model based on active page route
  useEffect(() => {
    if (!pageData) return;
    const slug = pageData.slug;
    if (slug.includes('futbolki') || slug.includes('longslivy')) {
      setModel('tshirt');
    } else if (slug.includes('hudi') || slug.includes('tolstovki') || slug.includes('zhiletki') || slug.includes('vetrovki')) {
      setModel('hoodie');
    } else if (slug.includes('svitshoty')) {
      setModel('sweatshirt');
    } else if (slug.includes('kepki')) {
      setModel('cap');
    }
  }, [pageData]);

  const [color, setColor] = useState('#161b22');
  const [placement] = useState<'chest-center' | 'chest-left' | 'back' | 'sleeve'>('chest-center');
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  
  // Controls
  const [logoScale, setLogoScale] = useState(100);
  const [logoRotation, setLogoRotation] = useState(0);
  const [logoPosX, setLogoPosX] = useState(0);
  const [logoPosY, setLogoPosY] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const colorPalette = [
    { name: 'Черный Графит', hex: '#161b22' },
    { name: 'Молочно-Белый', hex: '#f8f6f1' },
    { name: 'Фирменный Оранжевый', hex: '#ff5c00' },
    { name: 'Тёмно-Синий', hex: '#0f172a' },
    { name: 'Бежевый Песочный', hex: '#d4b996' },
    { name: 'Изумрудный', hex: '#065f46' },
    { name: 'Бордовый Марсала', hex: '#881337' },
    { name: 'Серый Меланж', hex: '#475569' }
  ];

  const modelsList = [
    { id: 'hoodie', name: 'Худи Оверсайз', price: 'от 1290 ₽' },
    { id: 'tshirt', name: 'Футболка Пенье', price: 'от 350 ₽' },
    { id: 'sweatshirt', name: 'Свитшот 3-х нитка', price: 'от 990 ₽' },
    { id: 'cap', name: 'Кепка с вышивкой', price: 'от 290 ₽' }
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedLogo(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 500;
    canvas.height = 500;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = color;
    
    ctx.beginPath();
    if (model === 'tshirt') {
      ctx.roundRect(120, 100, 260, 340, 20);
      ctx.roundRect(60, 100, 90, 100, 15);
      ctx.roundRect(350, 100, 90, 100, 15);
    } else if (model === 'hoodie') {
      ctx.roundRect(110, 110, 280, 340, 25);
      ctx.roundRect(160, 30, 180, 100, 40);
      ctx.roundRect(160, 330, 180, 90, 10);
    } else if (model === 'sweatshirt') {
      ctx.roundRect(115, 110, 270, 330, 20);
      ctx.roundRect(55, 110, 90, 110, 15);
      ctx.roundRect(355, 110, 90, 110, 15);
    } else {
      ctx.arc(250, 220, 120, Math.PI, 0, false);
      ctx.roundRect(130, 220, 240, 30, 10);
    }
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#30363d';
    ctx.stroke();

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.moveTo(250, 50);
    ctx.lineTo(250, 450);
    ctx.stroke();
    ctx.setLineDash([]);

    if (uploadedLogo) {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        
        let baseX = 250 + logoPosX;
        let baseY = 220 + logoPosY;

        if (placement === 'chest-left') baseX = 200 + logoPosX;
        if (placement === 'back') baseY = 200 + logoPosY;

        ctx.translate(baseX, baseY);
        ctx.rotate((logoRotation * Math.PI) / 180);

        const targetW = (img.width > 0 ? 120 : 100) * (logoScale / 100);
        const targetH = (img.height / (img.width || 1)) * targetW;

        ctx.drawImage(img, -targetW / 2, -targetH / 2, targetW, targetH);
        ctx.restore();
      };
      img.src = uploadedLogo;
    } else {
      ctx.fillStyle = color === '#f8f6f1' ? '#161b22' : '#ffffff';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('[ ВАШ ЛОГОТИП ]', 250 + logoPosX, 220 + logoPosY);
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText('Загрузите файл PNG / SVG', 250 + logoPosX, 240 + logoPosY);
    }
  }, [model, color, placement, uploadedLogo, logoScale, logoRotation, logoPosX, logoPosY]);

  const handleDownloadMockup = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `mockup-${model}-${color}.png`;
    link.click();
  };

  return (
    <section id="merch-constructor" className="py-16 bg-[#0b0f17] border-b border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>⚡ Онлайн-Конструктор Мерча • 3D Примерка</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {pageData && pageData.slug !== '/'
              ? `Примерьте ваш логотип на «${pageData.shortTitle}»`
              : 'Примерьте ваш логотип на одежду в онлайн-конструкторе'}
          </h2>
          <p className="text-sm text-gray-300">
            Загрузите логотип компании, выберите модель и цвет ткани. Сохраните макет и прикрепите к выезду «Чемодана образцов».
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Canvas Viewport */}
          <div className="lg:col-span-6 glass-panel p-6 rounded-2xl border border-gray-700 flex flex-col items-center justify-center relative">
            <div className="absolute top-4 left-4 bg-gray-900/80 px-3 py-1.5 rounded-lg border border-gray-800 text-xs font-bold text-gray-300">
              Холст 2D-визуализации
            </div>

            <canvas
              ref={canvasRef}
              className="w-full max-w-[420px] h-[420px] rounded-xl border border-gray-800 bg-[#0d1117] shadow-inner"
            ></canvas>

            {/* Canvas Action Bar */}
            <div className="w-full flex items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-800">
              <button
                onClick={handleDownloadMockup}
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Скачать PNG</span>
              </button>

              <button
                onClick={() => onOpenSuitcaseModal({ model, color, logo: uploadedLogo })}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-lg cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Примерка в офис с этим макетом</span>
              </button>
            </div>
          </div>

          {/* Constructor Controls */}
          <div className="lg:col-span-6 space-y-6">
            {/* Model Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                1. Выберите модель одежды:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {modelsList.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setModel(m.id as any)}
                    className={`p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer ${
                      model === m.id
                        ? 'bg-orange-500/20 border-orange-500 text-white'
                        : 'bg-gray-900/60 border-gray-800 text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs">{m.name}</div>
                      <div className="text-[10px] text-gray-400">{m.price}</div>
                    </div>
                    {model === m.id && <Check className="w-4 h-4 text-orange-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                <Palette className="w-4 h-4 text-orange-400" />
                <span>2. Цвет ткани по вееру Pantone:</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {colorPalette.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(c.hex)}
                    title={c.name}
                    className={`w-9 h-9 rounded-full border-2 transition-transform cursor-pointer flex items-center justify-center ${
                      color === c.hex ? 'scale-110 border-orange-500 ring-2 ring-orange-500/40' : 'border-gray-700 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {color === c.hex && <Check className={`w-4 h-4 ${c.hex === '#f8f6f1' ? 'text-black' : 'text-white'}`} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Logo Upload Box */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-orange-400" />
                <span>3. Загрузить логотип вашей компании:</span>
              </label>
              <div className="relative border-2 border-dashed border-gray-700 hover:border-orange-500/50 rounded-xl p-4 text-center bg-gray-900/40 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                <div className="text-xs font-bold text-white">Нажмите для выбора логотипа (PNG, SVG, JPG)</div>
                <div className="text-[10px] text-gray-400">Поддерживаются файлы с прозрачным фоном</div>
              </div>
            </div>

            {/* Position & Scale Sliders */}
            {uploadedLogo && (
              <div className="p-4 bg-gray-900/80 rounded-xl border border-gray-800 space-y-4 animate-in fade-in">
                <div className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                  Настройки расположения и размера:
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                      <ZoomIn className="w-3.5 h-3.5" /> Размер ({logoScale}%)
                    </label>
                    <input
                      type="range"
                      min="30"
                      max="200"
                      value={logoScale}
                      onChange={(e) => setLogoScale(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg accent-orange-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                      <RotateCw className="w-3.5 h-3.5" /> Поворот ({logoRotation}°)
                    </label>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={logoRotation}
                      onChange={(e) => setLogoRotation(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg accent-orange-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                      <Move className="w-3.5 h-3.5" /> Сдвиг X ({logoPosX}px)
                    </label>
                    <input
                      type="range"
                      min="-100"
                      max="100"
                      value={logoPosX}
                      onChange={(e) => setLogoPosX(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg accent-orange-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                      <Move className="w-3.5 h-3.5" /> Сдвиг Y ({logoPosY}px)
                    </label>
                    <input
                      type="range"
                      min="-100"
                      max="100"
                      value={logoPosY}
                      onChange={(e) => setLogoPosY(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg accent-orange-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
