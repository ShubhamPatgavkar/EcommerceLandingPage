import { useState, useEffect } from 'react';
import { Menu, Search, Heart, ShoppingCart, Phone, ChevronLeft, ChevronRight, ArrowRight, Star, Truck, DollarSign, Percent, Headphones as HeadphonesIcon, Mail, Facebook, Twitter, Instagram, Youtube, MapPin, Eye } from 'lucide-react';
import data from './data/data.json';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('new');
  const [timeLeft, setTimeLeft] = useState({ days: 62, hours: 23, minutes: 46, seconds: 27 });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const slideTimer = setInterval(() => setCurrentSlide(p => (p + 1) % data.heroSlides.length), 5000);
    const countdownTimer = setInterval(() => {
      setTimeLeft(p => {
        let { days, hours, minutes, seconds } = p;
        if (seconds > 0) seconds--;
        else { seconds = 59; if (minutes > 0) minutes--; else { minutes = 59; if (hours > 0) hours--; else { hours = 23; if (days > 0) days--; }}}
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => { clearInterval(slideTimer); clearInterval(countdownTimer); };
  }, []);

  const icons = { truck: Truck, 'dollar-sign': DollarSign, percent: Percent, headphones: HeadphonesIcon };
  const products = activeTab === 'featured' ? data.products.filter(p => p.featured) : data.products;
  const dealProducts = data.products.filter(p => p.dealOfDay);

  const Stars = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="bg-slate-900 text-white py-2 px-4 text-center text-sm">
          <span className="hidden md:inline">{data.site.topBanner}</span>
          <span className="md:hidden">Free Shipping $570+</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl">🏝️</div>
              <span className="text-xl md:text-2xl font-bold">{data.site.name}</span>
            </div>

            <div className="hidden lg:flex flex-1 max-w-2xl border border-gray-300 rounded-lg overflow-hidden">
              <input type="text" placeholder="Search for Products..." className="flex-1 px-4 py-2 outline-none" />
              <select className="px-4 py-2 border-l bg-white outline-none text-sm">
                <option>All Categories</option>
                {data.categories.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
              <button className="bg-orange-500 hover:bg-orange-600 px-6 transition-colors">
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <Heart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
              <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="lg:hidden mt-3 flex border border-gray-300 rounded-lg overflow-hidden">
            <input type="text" placeholder="Search..." className="flex-1 px-4 py-2 outline-none text-sm" />
            <button className="bg-orange-500 px-4"><Search className="w-4 h-4 text-white" /></button>
          </div>
        </div>

        <nav className="bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600">
                <Menu className="w-5 h-5" />
                <span className="hidden md:inline font-medium">All Categories</span>
              </button>
              <div className="hidden md:flex gap-1">
                {['Home', 'Shop', 'Products', 'Contact'].map(link => (
                  <a key={link} href="#" className="px-4 py-3 hover:text-orange-500">{link}</a>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4" />
              <div className="font-semibold">{data.site.phone}</div>
            </div>
          </div>
        </nav>
      </header>

      <section className="relative bg-teal-700 overflow-hidden">
        <div className="max-w-7xl mx-auto relative h-[400px] md:h-[500px]">
          {data.heroSlides.map((slide, i) => (
            <div key={slide.id} className={`absolute inset-0 transition-all duration-500 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
              <div className="grid md:grid-cols-2 gap-8 h-full items-center px-4 md:px-8">
                <div className="text-white space-y-6">
                  <p className="text-lg md:text-xl">{slide.subtitle}</p>
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">{slide.title}</h1>
                  <p className="text-xl md:text-2xl relative inline-block">
                    {slide.offer}
                    <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8">
                      <path d="M2 5C50 2 100 2 198 5" stroke="#FFA500" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </p>
                  <button className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 flex items-center gap-2 group">
                    {slide.buttonText} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => setCurrentSlide((currentSlide - 1 + data.heroSlides.length) % data.heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button onClick={() => setCurrentSlide((currentSlide + 1) % data.heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {data.heroSlides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`transition-all rounded-full ${i === currentSlide ? 'w-8 h-3 bg-white' : 'w-3 h-3 bg-white/50'}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {data.categories.map(cat => (
              <div key={cat.id} className="group cursor-pointer text-center">
                <div className="relative aspect-square rounded-full bg-gradient-to-br from-blue-50 to-blue-100 p-6 md:p-8 mb-3 overflow-hidden hover:shadow-xl transition-all">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-bold group-hover:text-orange-500 transition-colors">{cat.name}</h3>
                <p className="text-sm text-gray-600">{cat.productCount} Product</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {data.features.map(f => {
              const Icon = icons[f.icon as keyof typeof icons];
              return (
                <div key={f.id} className="flex items-center gap-4 p-4 md:p-6 bg-gray-50 rounded-lg hover:bg-orange-50 group transition-all">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                    <Icon className="w-6 h-6 md:w-7 md:h-7 text-orange-500 group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm md:text-base">{f.title}</h3>
                    <p className="text-xs md:text-sm text-gray-600">{f.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 md:mb-12 gap-4">
            <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
              Trending Products
              <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full" />
            </h2>
            <div className="flex gap-2 border-b-2 border-gray-200">
              {['new', 'featured', 'top'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 md:px-6 py-2 font-semibold capitalize transition-all relative ${activeTab === tab ? 'text-blue-600' : 'text-gray-600'}`}>
                  {tab === 'top' ? 'Top Sellers' : tab}
                  {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {products.slice(0, 8).map(p => (
              <div key={p.id} className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all">
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  {!p.inStock && <span className="absolute top-3 right-3 z-10 bg-pink-600 text-white text-xs font-semibold px-3 py-1 rounded">Out-Of-Stock</span>}
                  {p.originalPrice && <span className="absolute top-3 left-3 z-10 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded">-{Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%</span>}
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white shadow-lg"><Heart className="w-5 h-5" /></button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white shadow-lg"><Eye className="w-5 h-5" /></button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white shadow-lg"><ShoppingCart className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-xs text-gray-500 uppercase">{p.category}</p>
                  <h3 className="font-semibold text-gray-900 hover:text-orange-500 cursor-pointer line-clamp-1">{p.name}</h3>
                  <div className="flex items-center gap-1">
                    <Stars rating={p.rating} />
                    <span className="text-sm text-gray-600 ml-1">({p.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.originalPrice && <span className="text-sm text-gray-400 line-through">${p.originalPrice.toFixed(2)}</span>}
                    <span className="text-xl font-bold text-blue-600">${p.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {data.promotionalBanners.map(b => (
              <div key={b.id} className="relative rounded-2xl overflow-hidden group cursor-pointer h-48 md:h-64" style={{ backgroundColor: b.backgroundColor }}>
                <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 z-10">
                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <p className="text-xs md:text-sm text-gray-700 mb-1 md:mb-2">{b.subtitle}</p>
                      <h3 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">{b.title}</h3>
                    </div>
                    <button className="inline-flex items-center gap-2 text-gray-900 font-semibold hover:gap-3 transition-all">
                      {b.buttonText} <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="absolute right-0 top-0 h-full w-1/2 flex items-center justify-end">
                  <img src={b.image} alt={b.title} className="h-4/5 object-contain transform group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 md:mb-12 gap-4">
            <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
              Deal of The Day
              <div className="absolute -bottom-2 left-0 w-16 h-1 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full" />
            </h2>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold group">
              View All Deals <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {dealProducts.map(p => (
              <div key={p.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all group">
                <div className="relative aspect-square bg-gray-50 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-1">{p.category}</p>
                    <h3 className="font-bold text-lg text-gray-900 hover:text-orange-500 cursor-pointer">{p.name}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    <Stars rating={p.rating} />
                    <span className="text-sm text-gray-600 ml-1">({p.reviews})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {p.originalPrice && <span className="text-sm text-gray-400 line-through">${p.originalPrice.toFixed(2)}</span>}
                    <span className="text-2xl font-bold text-blue-600">${p.price.toFixed(2)}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 pt-4 border-t border-gray-200">
                    {[{v: timeLeft.days, l: 'Day'}, {v: timeLeft.hours, l: 'Hrs'}, {v: timeLeft.minutes, l: 'Min'}, {v: timeLeft.seconds, l: 'Sec'}].map((t, i) => (
                      <div key={i} className="text-center">
                        <div className="text-xl md:text-2xl font-bold text-gray-900">{String(t.v).padStart(2, '0')}</div>
                        <div className="text-xs text-gray-500 uppercase">{t.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl">🏝️</div>
                <span className="text-2xl font-bold text-white">{data.site.name}</span>
              </div>
              <p className="text-sm mb-4">Your trusted destination for electronics and gadgets.</p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                {['About Us', 'Shop', 'Products', 'Track Order', 'Support'].map(link => (
                  <li key={link}><a href="#" className="hover:text-orange-500 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4">Information</h3>
              <ul className="space-y-2 text-sm">
                {['Privacy Policy', 'Refund Policy', 'Shipping', 'Terms', 'FAQ'].map(link => (
                  <li key={link}><a href="#" className="hover:text-orange-500 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-0.5 text-orange-500" /><span>123 Main St, New York, NY 10001</span></li>
                <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-orange-500" /><span>{data.site.phone}</span></li>
                <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-orange-500" /><span>support@travila.com</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            <p>&copy; 2023 {data.site.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
