// App.tsx
import React, { useState, useEffect, useRef } from 'react';

// --- Menu Data ---
const menuItems = [
  { cat: 'biryani', name: 'Hyderabadi Dum Biryani', desc: 'Slow-cooked in sealed handi with saffron-infused basmati and tender chicken', price: 299, badge: 'Bestseller', spice: '🌶🌶🌶', emoji: '🍛' },
  { cat: 'biryani', name: 'Royal Mutton Biryani', desc: 'Fall-off-the-bone mutton in aromatic dum—the king of biryanis', price: 399, badge: 'Signature', spice: '🌶🌶🌶', emoji: '🍛' },
  { cat: 'biryani', name: 'Nawabi Chicken Biryani', desc: 'Marinated overnight in royal spices, layered with caramelised onions', price: 279, badge: 'Popular', spice: '🌶🌶', emoji: '🍛' },
  { cat: 'biryani', name: 'Special Egg Biryani', desc: 'A rich saffron biryani with perfectly cooked masala eggs', price: 199, badge: 'Value', spice: '🌶🌶', emoji: '🍛' },
  { cat: 'kebab', name: 'Seekh Kebab Platter', desc: 'Minced mutton on skewers, charcoal-grilled and served with mint chutney', price: 249, badge: 'New', spice: '🌶🌶🌶', emoji: '🍢' },
  { cat: 'kebab', name: 'Murgh Malai Kebab', desc: 'Creamy chicken kebabs marinated in cream and spices—melt-in-mouth', price: 229, badge: 'Mild', spice: '🌶', emoji: '🍢' },
  { cat: 'kebab', name: 'Shammi Kebab', desc: 'Classic Hyderabadi double-fried mutton patties with onion rings', price: 199, badge: 'Classic', spice: '🌶🌶', emoji: '🍢' },
  { cat: 'starter', name: 'Chicken 65', desc: 'Deep-fried crispy chicken with red chillies—the Hyderabadi street classic', price: 179, badge: 'Hot', spice: '🌶🌶🌶', emoji: '🍗' },
  { cat: 'starter', name: 'Tandoori Chicken Half', desc: 'Half chicken marinated and cooked to perfection in tandoor oven', price: 299, badge: 'Must Try', spice: '🌶🌶', emoji: '🍗' },
  { cat: 'starter', name: 'Mutton Paya Soup', desc: 'Slow-cooked bone broth with warm spices—perfect for cold nights', price: 149, badge: 'Comfort', spice: '🌶🌶', emoji: '🍗' },
  { cat: 'grill', name: 'Chicken Shawarma Roll', desc: 'Juicy marinated chicken in fresh pita with garlic sauce and pickles', price: 129, badge: 'Quick Bite', spice: '🌶🌶', emoji: '🌯' },
  { cat: 'grill', name: 'Mixed Grill Platter', desc: 'A royal spread—seekh, tikka, tandoori, and drumstick all on one plate', price: 549, badge: 'Feast', spice: '🌶🌶🌶', emoji: '🥩' },
  { cat: 'combo', name: 'Family Biryani Box', desc: '2.5 kg biryani + raita + salan + 8 starters. Feeds 4–5 people royally', price: 999, badge: 'Best Value', spice: '🌶🌶', emoji: '🎁' },
  { cat: 'combo', name: 'Midnight Special', desc: '1 kg biryani + 6 kebabs + 2 drinks. The perfect late-night combo', price: 599, badge: 'Late Night', spice: '🌶🌶🌶', emoji: '🎁' },
  { cat: 'combo', name: 'Office Party Pack', desc: '3 kg biryani + 20 starters + 10 drinks. Feed your whole team.', price: 1999, badge: '🏢 Office', spice: '🌶🌶', emoji: '🎁' },
];

const trending = [
  { name: 'Hyderabadi Dum Biryani', price: 299, emoji: '🍛' },
  { name: 'Chicken 65', price: 179, emoji: '🍗' },
  { name: 'Seekh Kebab', price: 249, emoji: '🍢' },
  { name: 'Shawarma Roll', price: 129, emoji: '🌯' },
  { name: 'Mutton Biryani', price: 399, emoji: '🍛' },
  { name: 'Tandoori Chicken', price: 299, emoji: '🔥' },
  { name: 'Family Biryani Box', price: 999, emoji: '🎁' },
  { name: 'Mixed Grill', price: 549, emoji: '🥩' },
];

const testimonials = [
  { text: 'The Hyderabadi Dum Biryani is the best I\'ve had outside of Old City. Genuinely royal.', name: 'Arjun Reddy', loc: 'Kukatpally', init: 'AR', stars: 5 },
  { text: 'Ordered the family pack for 8 people. Everyone was speechless. Will order again.', name: 'Priya Sharma', loc: 'Banjara Hills', init: 'PS', stars: 5 },
  { text: 'The mutton is so tender. You can tell it\'s been slow-cooked with love and patience.', name: 'Mohammed Faiz', loc: 'HITEC City', init: 'MF', stars: 5 },
  { text: 'Late night biryani craving at 1 AM? Dumshot delivered in 28 mins. Absolute legends.', name: 'Sneha Patel', loc: 'Miyapur', init: 'SP', stars: 5 },
  { text: 'The Seekh Kebab platter is insane—charcoal flavour, juicy, perfect spice level.', name: 'Rahul Nair', loc: 'Gachibowli', init: 'RN', stars: 5 },
  { text: 'Premium quality at takeaway prices. The packaging keeps it hot throughout the ride.', name: 'Divya Krishnan', loc: 'Jubilee Hills', init: 'DK', stars: 5 },
  { text: 'Family biryani box was more than enough for 6 people. Great value for money!', name: 'Venkat Rao', loc: 'LB Nagar', init: 'VR', stars: 5 },
  { text: 'The saffron aroma hits you before you even open the box. Absolutely divine.', name: 'Aisha Khan', loc: 'Tolichowki', init: 'AK', stars: 5 },
];

const categories = [
  { name: 'Biryani', icon: '🍛', count: '12 Varieties', bgGradient: 'from-amber-950/80 to-stone-950' },
  { name: 'Kebabs', icon: '🍢', count: '8 Varieties', bgGradient: 'from-red-950/80 to-stone-950' },
  { name: 'Grills', icon: '🥩', count: '6 Varieties', bgGradient: 'from-orange-950/80 to-stone-950' },
  { name: 'Shawarma', icon: '🌯', count: '5 Varieties', bgGradient: 'from-amber-950/60 to-stone-950' },
  { name: 'Starters', icon: '🍗', count: '14 Varieties', bgGradient: 'from-red-950/70 to-stone-950' },
  { name: 'Combos', icon: '🎁', count: '10 Packages', bgGradient: 'from-stone-800/80 to-stone-950' },
  { name: 'Tandoori', icon: '🔥', count: '9 Varieties', bgGradient: 'from-orange-950/80 to-stone-950' },
  { name: 'Family Packs', icon: '👨‍👩‍👧‍👦', count: 'Feeds 4–10 People', bgGradient: 'from-amber-950/80 to-stone-950', span: true },
];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-16 py-5 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-xl py-3 border-b border-red-900/20' : ''}`}>
      <a href="#" className="font-bebas text-3xl tracking-wider text-white">DUM<span className="text-red-600">SHOT</span></a>
      <ul className="hidden md:flex gap-8 text-sm tracking-wider uppercase font-medium">
        <li><a href="#menu" className="text-white/70 hover:text-white transition">Menu</a></li>
        <li><a href="#showcase" className="text-white/70 hover:text-white transition">Our Story</a></li>
        <li><a href="#offers" className="text-white/70 hover:text-white transition">Offers</a></li>
        <li><a href="#gallery" className="text-white/70 hover:text-white transition">Gallery</a></li>
        <li><a href="#testimonials" className="text-white/70 hover:text-white transition">Reviews</a></li>
      </ul>
      <button onClick={scrollToMenu} className="bg-red-700 hover:bg-red-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 clip-tab transition-all duration-300">Order Takeaway</button>
    </nav>
  );
};

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const bowlRef = useRef(null);
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (bowlRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        bowlRef.current.style.transform = `translateY(-50%) translate(${x}px, ${y}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-tr from-red-950/20 via-transparent to-amber-900/10"></div>
      <div className="absolute w-[600px] h-[600px] rounded-full bg-red-700/10 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-slow pointer-events-none"></div>
      
      <div ref={bowlRef} className="absolute right-[2%] md:right-[8%] top-1/2 -translate-y-1/2 w-[220px] md:w-[420px] transition-transform duration-200 ease-out pointer-events-none z-10">
        <img src="https://placehold.co/400x400/2a1a08/d4a017?text=BOWL" alt="Biryani Bowl" className="w-full drop-shadow-[0_30px_60px_rgba(203,0,0,0.35)] animate-float" />
      </div>

      <div className="relative z-20 max-w-2xl px-6 md:px-12 lg:px-16">
        <div className="flex items-center gap-3 text-red-600 text-xs font-semibold tracking-[4px] mb-6">
          <span className="w-8 h-px bg-red-600"></span> Hyderabadi Dum Biryani
        </div>
        <h1 className="font-bebas text-7xl md:text-8xl lg:text-[5.5rem] leading-none text-white">
          <span className="inline-block animate-slideUp">THE</span><br />
          <span className="inline-block text-red-600 animate-slideUp [animation-delay:150ms]">ROYAL</span><br />
          <span className="inline-block animate-slideUp [animation-delay:300ms]">BIRYANI</span>
        </h1>
        <p className="text-white/60 text-base leading-relaxed mt-6 mb-10 max-w-lg animate-fadeIn [animation-delay:600ms] opacity-0 fill-mode-forwards">
          Experience the authentic flavours of Hyderabad—where every grain of rice is infused with centuries of culinary heritage, premium spices, and the finest slow-cooked meat.
        </p>
        <div className="flex gap-4 animate-fadeIn [animation-delay:800ms] opacity-0 fill-mode-forwards">
          <button onClick={scrollToMenu} className="bg-red-700 hover:bg-red-800 text-white text-sm font-bold uppercase tracking-wider px-8 py-4 clip-tab transition-all duration-300 hover:scale-105 shadow-lg shadow-red-900/30">🔥 Order Now</button>
          <button onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })} className="border border-white/20 hover:border-red-600 bg-transparent text-white text-sm font-medium uppercase tracking-wider px-8 py-4 clip-tab transition-all duration-300 hover:text-red-600">Our Story</button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce-slow">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-white"></div>
        <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
      </div>
    </section>
  );
};

const DeliveryBar = () => (
  <div className="bg-red-700 text-white py-3 px-6 flex flex-wrap justify-center gap-4 md:gap-12 text-xs font-bold uppercase tracking-wider">
    <span>🛵 Free delivery above ₹499</span>
    <span>⚡ 30-minute delivery</span>
    <span>🌙 Open till 2 AM</span>
    <span>📍 Hyderabad & Secunderabad</span>
  </div>
);

const Categories = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="categories" ref={ref} className="py-20 px-6 md:px-16 bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <span className="text-red-600 text-xs tracking-[4px] uppercase">Explore</span>
          <h2 className="font-bebas text-5xl md:text-7xl text-white">OUR <span className="text-amber-600">MENU</span></h2>
          <p className="text-white/40 max-w-lg mt-2">From the royal Hyderabadi Dum to smoky tandoori delights—crafted for the bold.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 mt-12">
          {categories.map((cat, idx) => (
            <div key={idx} className={`relative overflow-hidden group h-64 ${cat.span ? 'lg:col-span-2' : ''} transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${idx === 0 ? 'lg:row-span-2 lg:h-[28rem]' : ''}`} style={{ transitionDelay: `${idx * 80}ms` }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.bgGradient} transition-transform duration-700 group-hover:scale-110`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                <span className="text-3xl">{cat.icon}</span>
                <h3 className="font-bebas text-2xl mt-2">{cat.name}</h3>
                <p className="text-white/50 text-xs mt-1">{cat.count}</p>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Showcase = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="showcase" ref={ref} className="py-20 px-6 md:px-16 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          <div className="aspect-square bg-gradient-to-br from-amber-950/50 to-stone-950 rounded-sm flex items-center justify-center relative overflow-hidden">
            <img src="https://placehold.co/400x400/3a2010/d4a017?text=HANDI" alt="Handi" className="w-3/4 drop-shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-tr from-red-900/20 to-transparent pointer-events-none"></div>
          </div>
        </div>
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
          <div className="section-header">
            <span className="text-red-600 text-xs tracking-[4px] uppercase">The Craft</span>
            <h2 className="font-bebas text-5xl md:text-6xl text-white">AUTHENTIC<br /><span className="text-amber-600">DUM</span> COOKING</h2>
            <p className="text-white/40 max-w-lg mt-2 mb-8">Sealed in a handi, slow-cooked over charcoal for 4 hours. Every layer tells the story of Hyderabadi royalty.</p>
          </div>
          <div className="space-y-4">
            {[
              { num: '01', title: 'Premium Basmati', desc: 'Long-grain aged basmati sourced from the foothills of the Himalayas—fluffy, fragrant, perfection.' },
              { num: '02', title: 'Dum Sealing Technique', desc: 'The handi is sealed with dough and slow-cooked—letting every grain absorb the aromatic steam.' },
              { num: '03', title: 'Royal Spice Blend', desc: 'A secret masala passed down through generations—saffron, rose water, star anise, and more.' },
              { num: '04', title: 'Freshly Sourced Meat', desc: 'Halal-certified, fresh-cut chicken and mutton—never frozen, marinated overnight.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-5 border border-white/5 bg-white/[0.02] hover:border-red-900/40 transition-all duration-300 group">
                <span className="font-bebas text-3xl text-red-600">{item.num}</span>
                <div>
                  <h3 className="text-white font-bold text-sm tracking-wide">{item.title}</h3>
                  <p className="text-white/40 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const [filter, setFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const filteredItems = filter === 'all' ? menuItems : menuItems.filter(item => item.cat === filter);
  const addToOrder = (e, name) => {
    const btn = e.currentTarget;
    btn.textContent = '✓ Added';
    btn.classList.add('!bg-amber-600');
    setTimeout(() => {
      btn.textContent = 'Add +';
      btn.classList.remove('!bg-amber-600');
    }, 2000);
  };
  return (
    <section id="menu" ref={ref} className="py-20 px-6 md:px-16 bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <div className="section-header text-center md:text-left">
          <span className="text-red-600 text-xs tracking-[4px] uppercase">Signature Dishes</span>
          <h2 className="font-bebas text-5xl md:text-7xl text-white">ORDER <span className="text-amber-600">TODAY</span></h2>
          <p className="text-white/40 max-w-lg mx-auto md:mx-0">Bold flavours. Premium ingredients. Ready for takeaway in 30 minutes.</p>
        </div>
        <div className="flex flex-wrap justify-center md:justify-start gap-2 my-12">
          {['all', 'biryani', 'kebab', 'starter', 'grill', 'combo'].map(tab => (
            <button key={tab} onClick={() => setFilter(tab)} className={`px-6 py-2 text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${filter === tab ? 'bg-red-700 border-red-700 text-white' : 'border-white/10 text-white/50 hover:border-red-700/50 hover:text-white'}`}>
              {tab === 'all' ? 'All' : tab === 'starter' ? 'Starters' : tab === 'grill' ? 'Grills & Tandoori' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div key={idx} className={`bg-stone-900/50 border border-white/5 rounded-sm overflow-hidden hover:border-red-900/50 hover:-translate-y-2 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${idx * 60}ms` }}>
              <div className="h-44 bg-gradient-to-br from-stone-800 to-stone-950 flex items-center justify-center text-6xl relative">
                <span>{item.emoji}</span>
                <span className="absolute top-3 left-3 bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1">{item.badge}</span>
              </div>
              <div className="p-5">
                <h3 className="font-cormorant text-xl font-semibold text-white">{item.name}</h3>
                <p className="text-white/40 text-xs mt-1 line-clamp-2">{item.desc} {item.spice}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bebas text-2xl text-amber-600">₹{item.price} <span className="text-white/40 text-xs font-sans">takeaway</span></span>
                  <button onClick={(e) => addToOrder(e, item.name)} className="bg-red-700 hover:bg-red-800 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 clip-tab-sm transition-all duration-300">Add +</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trending = () => {
  const scrollRef = useRef(null);
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    let scrollPos = 0;
    const interval = setInterval(() => {
      if (container) {
        scrollPos += 1;
        if (scrollPos >= container.scrollWidth - container.clientWidth) scrollPos = 0;
        container.scrollLeft = scrollPos;
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="trending" className="py-20 px-6 md:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <span className="text-red-600 text-xs tracking-[4px] uppercase">Most Ordered</span>
          <h2 className="font-bebas text-5xl md:text-7xl text-white">TRENDING <span className="text-amber-600">NOW</span></h2>
        </div>
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide mt-12 pb-4">
          {trending.map((item, idx) => (
            <div key={idx} className="min-w-[200px] bg-stone-900/50 border border-white/5 rounded-sm overflow-hidden hover:border-red-900/50 hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
              <div className="h-36 bg-gradient-to-br from-stone-800 to-stone-950 flex items-center justify-center text-5xl relative">
                <span>{item.emoji}</span>
                <span className="absolute top-2 left-2 font-bebas text-3xl text-red-700/80">#{idx + 1}</span>
              </div>
              <div className="p-4">
                <h4 className="font-cormorant text-lg font-semibold text-white">{item.name}</h4>
                <p className="font-bebas text-xl text-amber-600">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Offers = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: '--', minutes: '--', seconds: '--' });
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date(); midnight.setHours(23, 59, 59, 0);
      const diff = midnight.getTime() - now.getTime();
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ hours: hours.toString().padStart(2, '0'), minutes: minutes.toString().padStart(2, '0'), seconds: seconds.toString().padStart(2, '0') });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="offers" className="py-20 px-6 md:px-16 bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <div className="section-header text-center">
          <span className="text-red-600 text-xs tracking-[4px] uppercase">Hot Deals</span>
          <h2 className="font-bebas text-5xl md:text-7xl text-white">TODAY'S <span className="text-amber-600">OFFERS</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-stone-900/50 border border-red-900/30 p-8 relative overflow-hidden group hover:border-red-600 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="absolute top-3 right-3 bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 animate-pulse">🔥 Flash Sale</div>
            <div className="font-bebas text-7xl text-red-600">30%</div>
            <h3 className="font-cormorant text-xl font-semibold text-white mt-2">Royal Biryani Feast</h3>
            <p className="text-white/40 text-sm mt-1">On all Hyderabadi Dum Biryani orders above ₹599.</p>
            <div className="inline-block mt-4 bg-red-900/20 border border-red-900/40 px-4 py-2 text-red-600 text-xs font-bold tracking-wider">🏷️ DUMSHOT30</div>
            <div className="flex gap-3 mt-5">
              <div className="text-center"><span className="font-bebas text-3xl text-amber-600">{timeLeft.hours}</span><p className="text-white/30 text-[10px] uppercase tracking-wide">Hours</p></div>
              <div className="text-center"><span className="font-bebas text-3xl text-amber-600">{timeLeft.minutes}</span><p className="text-white/30 text-[10px] uppercase tracking-wide">Mins</p></div>
              <div className="text-center"><span className="font-bebas text-3xl text-amber-600">{timeLeft.seconds}</span><p className="text-white/30 text-[10px] uppercase tracking-wide">Secs</p></div>
            </div>
          </div>
          <div className="bg-stone-900/50 border border-red-900/30 p-8 group hover:border-red-600 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="font-bebas text-6xl text-red-600">FREE</div>
            <h3 className="font-cormorant text-xl font-semibold text-white mt-2">Delivery Weekend</h3>
            <p className="text-white/40 text-sm mt-1">Free delivery on all orders this weekend. No minimum order value.</p>
            <div className="inline-block mt-4 bg-red-900/20 border border-red-900/40 px-4 py-2 text-red-600 text-xs font-bold tracking-wider">🏷️ FREEDEL</div>
          </div>
          <div className="bg-stone-900/50 border border-red-900/30 p-8 group hover:border-red-600 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="font-bebas text-6xl text-red-600">2+1</div>
            <h3 className="font-cormorant text-xl font-semibold text-white mt-2">Kebab Combo Deal</h3>
            <p className="text-white/40 text-sm mt-1">Order any 2 kebab platters and get a third absolutely free.</p>
            <div className="inline-block mt-4 bg-red-900/20 border border-red-900/40 px-4 py-2 text-red-600 text-xs font-bold tracking-wider">🏷️ KEBAB3</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const features = [
    { icon: '🥩', title: 'Premium Meat', desc: 'Halal-certified, freshly sourced every morning. Zero compromise.' },
    { icon: '🔥', title: 'Authentic Dum', desc: 'Slow-sealed handi cooking. Real charcoal. Real flavour.' },
    { icon: '🧼', title: 'Hygienic Kitchen', desc: 'FSSAI certified. Daily inspections. Spotless prep zones.' },
    { icon: '⚡', title: '30-Min Delivery', desc: 'Hot. On time. Guaranteed within 30 minutes or it\'s free.' },
    { icon: '🌙', title: 'Midnight Cravings', desc: 'Open till 2 AM. Because great biryani has no bedtime.' },
  ];
  return (
    <section id="why" ref={ref} className="py-20 px-6 md:px-16 bg-black">
      <div className="max-w-7xl mx-auto text-center">
        <span className="text-red-600 text-xs tracking-[4px] uppercase">Our Promise</span>
        <h2 className="font-bebas text-5xl md:text-7xl text-white mb-12">WHY <span className="text-amber-600">DUMSHOT</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-px bg-white/5">
          {features.map((feature, idx) => (
            <div key={idx} className={`bg-black p-8 text-center transition-all duration-700 hover:bg-stone-950 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${idx * 100}ms` }}>
              <div className="w-14 h-14 mx-auto rounded-full border border-red-900/30 bg-red-900/10 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="text-white text-sm font-bold uppercase tracking-wide mb-2">{feature.title}</h4>
              <p className="text-white/40 text-xs">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const scrollRef = useRef(null);
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollWidth = container.scrollWidth / 2;
    let scrollPos = 0;
    const interval = setInterval(() => {
      if (container) {
        scrollPos += 1;
        if (scrollPos >= scrollWidth) scrollPos = 0;
        container.scrollLeft = scrollPos;
      }
    }, 25);
    return () => clearInterval(interval);
  }, []);
  const doubledTestimonials = [...testimonials, ...testimonials];
  return (
    <section id="testimonials" className="py-20 px-6 md:px-16 bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="section-header">
          <span className="text-red-600 text-xs tracking-[4px] uppercase">Reviews</span>
          <h2 className="font-bebas text-5xl md:text-7xl text-white mb-10">WHAT THEY <span className="text-amber-600">SAY</span></h2>
        </div>
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide pb-6">
          {doubledTestimonials.map((t, idx) => (
            <div key={idx} className="min-w-[280px] md:min-w-[320px] bg-stone-900/50 border border-white/5 p-6 rounded-sm hover:border-red-900/30 transition-all duration-300">
              <div className="text-amber-600 text-sm tracking-wider">{'★'.repeat(t.stars)}</div>
              <p className="font-cormorant text-white/80 text-base italic mt-3 line-clamp-4">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-5">
                <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center text-white font-bold">{t.init}</div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-white/30 text-xs">📍 {t.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => (
  <section id="gallery" className="py-20 px-6 md:px-16 bg-black">
    <div className="max-w-7xl mx-auto">
      <div className="section-header text-center">
        <span className="text-red-600 text-xs tracking-[4px] uppercase">Visual Feast</span>
        <h2 className="font-bebas text-5xl md:text-7xl text-white">FOOD <span className="text-amber-600">GALLERY</span></h2>
        <p className="text-white/40 max-w-lg mx-auto">Premium dishes, plated beautifully—crafted for your eyes and your appetite.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 mt-12">
        {['🍛', '🍢', '🌯', '🥩', '🍗', '🔥'].map((emoji, idx) => (
          <div key={idx} className={`relative aspect-square bg-gradient-to-br from-stone-800 to-stone-950 flex items-center justify-center text-6xl group cursor-pointer overflow-hidden ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''} ${idx === 3 ? 'md:col-span-2' : ''}`}>
            <span className="transition-transform duration-500 group-hover:scale-110">{emoji}</span>
            <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300 flex items-center justify-center">
              <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">🔍</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-stone-950/90 border-t border-white/5 pt-16 pb-8 px-6 md:px-16">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div>
        <div className="font-bebas text-3xl text-white tracking-wider">DUM<span className="text-red-600">SHOT</span></div>
        <p className="text-white/30 text-sm mt-3 max-w-xs">Hyderabad's premium takeaway biryani experience. Authentic dum cooking, royal flavours, delivered to your door.</p>
        <div className="flex gap-3 mt-5">
          {['📸', '📘', '🐦', '▶', '🍽'].map((icon, i) => (
            <a key={i} href="#" className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/40 hover:border-red-600 hover:text-red-600 transition-all duration-300">{icon}</a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-red-600 text-xs font-bold tracking-[3px] uppercase mb-5">Quick Links</h4>
        <ul className="space-y-2">
          {['Full Menu', "Today's Offers", 'Gallery', 'Order Tracking', 'Franchise', 'About Us'].map(link => (
            <li key={link}><a href="#" className="text-white/40 text-sm hover:text-white transition">{link}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-red-600 text-xs font-bold tracking-[3px] uppercase mb-5">Order On</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-white/40 text-sm hover:text-white transition">🍽 Zomato</a></li>
          <li><a href="#" className="text-white/40 text-sm hover:text-white transition">🧡 Swiggy</a></li>
          <li><a href="#" className="text-white/40 text-sm hover:text-white transition">📲 Direct WhatsApp</a></li>
          <li><a href="#" className="text-white/40 text-sm hover:text-white transition">📞 Call to Order</a></li>
        </ul>
        <div className="mt-5">
          <h4 className="text-red-600 text-xs font-bold tracking-[3px] uppercase mb-3">Opening Hours</h4>
          <p className="text-white/40 text-sm">Mon–Fri: 11am – 2am<br />Sat–Sun: 10am – 3am</p>
        </div>
      </div>
      <div>
        <h4 className="text-red-600 text-xs font-bold tracking-[3px] uppercase mb-5">Contact</h4>
        <div className="text-white/40 text-sm space-y-3">
          <p><strong className="text-white text-[11px] block">📍 Address</strong>Shop 14, Biryani Lane, Kukatpally, Hyderabad – 500072</p>
          <p><strong className="text-white text-[11px] block">📞 Order Hotline</strong>+91 90000 00000</p>
          <p><strong className="text-white text-[11px] block">✉ Email</strong>hello@dumshot.in</p>
        </div>
        <button className="mt-5 w-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold uppercase tracking-wider py-3 clip-tab transition-all duration-300">🤝 Franchise Enquiry</button>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-white/25 text-xs">© 2025 Dumshot. All rights reserved. FSSAI Lic. No. 12345678901234</p>
      <div className="flex gap-3">
        <span className="text-white/25 text-[10px] border border-white/10 px-3 py-1">✅ FSSAI</span>
        <span className="text-white/25 text-[10px] border border-white/10 px-3 py-1">🥩 HALAL</span>
        <span className="text-white/25 text-[10px] border border-white/10 px-3 py-1">⚡ ISO 22000</span>
      </div>
    </div>
  </footer>
);

const FloatingOrder = () => {
  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <button onClick={scrollToMenu} className="fixed bottom-6 right-6 z-50 bg-red-700 hover:bg-red-800 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 py-3 px-5 clip-tab shadow-xl shadow-red-900/50 transition-all duration-300 hover:scale-105 animate-slideUpFade">
      <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span> Order Now
    </button>
  );
};

const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let rafId;
    let targetX = 0, targetY = 0;
    let ringX = 0, ringY = 0;
    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setCursorPos({ x: targetX, y: targetY });
    };
    const animate = () => {
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;
      setRingPos({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', handleMouseMove);
    animate();
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);
  return (
    <>
      <div className="fixed w-3 h-3 bg-red-600 rounded-full pointer-events-none z-[9999] transition-transform duration-75 mix-blend-difference" style={{ left: cursorPos.x, top: cursorPos.y, transform: 'translate(-50%, -50%)' }}></div>
      <div className="fixed w-9 h-9 border border-red-500/50 rounded-full pointer-events-none z-[9998] transition-all duration-100" style={{ left: ringPos.x, top: ringPos.y, transform: 'translate(-50%, -50%)' }}></div>
    </>
  );
};

const App = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const interactive = (e.target).closest('button, a, .group, .cursor-pointer');
      document.body.style.cursor = interactive ? 'none' : 'auto';
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return (
    <div className="bg-black text-white overflow-x-hidden font-sans">
      <CustomCursor />
      <Navbar />
      <Hero />
      <DeliveryBar />
      <Categories />
      <Showcase />
      <MenuSection />
      <Trending />
      <Offers />
      <WhyChoose />
      <Testimonials />
      <Gallery />
      <Footer />
      <FloatingOrder />
    </div>
  );
};

export default App;