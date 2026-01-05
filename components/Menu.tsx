
import React, { useState, useRef } from 'react';
import { MENU_ITEMS } from '../constants';
import { OrderItem, MenuItem } from '../types';

interface MenuProps {
  onSendOrder: (items: OrderItem[]) => void;
}

const Menu: React.FC<MenuProps> = ({ onSendOrder }) => {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [view, setView] = useState<'browsing' | 'cart'>('browsing');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  const categoryRefs = {
    drinks: useRef<HTMLDivElement>(null),
    pasta: useRef<HTMLDivElement>(null),
    dessert: useRef<HTMLDivElement>(null),
  };

  const scrollToCategory = (category: keyof typeof categoryRefs) => {
    setActiveCategory(category);
    categoryRefs[category].current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  };

  const cartTotal = MENU_ITEMS.reduce((acc, item) => acc + (item.price * (cart[item.id] || 0)), 0);
  const cartCount = (Object.values(cart) as number[]).reduce((a, b) => a + b, 0);

  const handleConfirmOrder = () => {
    const items: OrderItem[] = (Object.entries(cart) as [string, number][]).map(([id, qty]) => {
      const menu = MENU_ITEMS.find(m => m.id === id)!;
      return { id, name: menu.name, price: menu.price, quantity: qty, image: menu.image };
    });
    onSendOrder(items);
  };

  const renderItemCard = (item: MenuItem) => (
    <div key={item.id} className="bg-white p-5 rounded-[2.5rem] flex gap-6 items-center border border-slate-50 hover:shadow-lg transition-all animate-in fade-in slide-in-from-bottom-2">
      <div className="w-24 h-24 rounded-[2rem] overflow-hidden shrink-0 shadow-sm relative">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
         <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-[#0a192f] text-lg leading-tight">{item.name}</h4>
            <span className="text-[#ff5f00] font-black italic text-sm">R$ {item.price.toFixed(2)}</span>
         </div>
         <p className="text-[10px] text-slate-400 mb-4 line-clamp-1">{item.description}</p>
         <div className="flex justify-end">
            {cart[item.id] ? (
              <div className="flex items-center bg-slate-50 rounded-2xl px-3 py-1 gap-5 border border-slate-100">
                 <button onClick={() => removeFromCart(item.id)} className="text-[#ff5f00] font-bold text-lg">-</button>
                 <span className="font-black text-xs text-[#0a192f]">{cart[item.id]}</span>
                 <button onClick={() => addToCart(item.id)} className="text-[#ff5f00] font-bold text-lg">+</button>
              </div>
            ) : (
              <button onClick={() => addToCart(item.id)} className="bg-[#0a192f] text-white w-10 h-10 flex items-center justify-center rounded-2xl shadow-xl active:scale-95 transition-all">
                 <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="3">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                 </svg>
              </button>
            )}
         </div>
      </div>
    </div>
  );

  if (view === 'cart') {
    return (
      <div className="min-h-screen bg-white animate-in slide-in-from-bottom duration-500 flex flex-col">
        <div className="px-8 py-8 flex justify-between items-center border-b border-slate-50">
          <button onClick={() => setView('browsing')} className="p-2 -ml-2 text-[#0a192f]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h3 className="text-xl font-black italic text-[#0a192f] tracking-tighter">Confirmação Dash</h3>
          <button onClick={() => setCart({})} className="text-[#ff5f00] font-black text-xs uppercase tracking-widest">Limpar</button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {(Object.entries(cart) as [string, number][]).map(([id, qty]) => {
            const item = MENU_ITEMS.find(m => m.id === id)!;
            return (
              <div key={id} className="flex gap-6 items-center group">
                <div className="w-24 h-24 rounded-[2rem] overflow-hidden shrink-0 border-4 border-slate-50 p-1 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-[1.5rem]" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-[#0a192f] text-lg leading-tight">{item.name}</h4>
                    <span className="font-black text-[#ff5f00] italic">R$ {(item.price * qty).toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-4 line-clamp-1">{item.description}</p>
                  <div className="flex items-center justify-between">
                     <button onClick={() => removeFromCart(id)} className="text-slate-300 text-[9px] uppercase font-black tracking-widest flex items-center gap-1 hover:text-red-500 transition-colors">
                       Remover
                     </button>
                     <div className="flex items-center bg-slate-50 rounded-2xl px-3 py-1.5 gap-5 border border-slate-100">
                       <button onClick={() => removeFromCart(id)} className="text-slate-400 font-bold text-xl">-</button>
                       <span className="font-black text-sm w-4 text-center text-[#0a192f]">{qty}</span>
                       <button onClick={() => addToCart(id)} className="bg-[#ff5f00] text-white w-7 h-7 flex items-center justify-center rounded-xl shadow-lg shadow-orange-500/20 font-black">+</button>
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-10 bg-white border-t border-slate-50 rounded-t-[4rem] shadow-2xl space-y-8">
          <div className="flex justify-between items-center px-2">
             <span className="text-[#0a192f] font-black italic text-3xl tracking-tighter">Total</span>
             <span className="text-[#ff5f00] font-black text-4xl italic tracking-tighter">R$ {cartTotal.toFixed(2)}</span>
          </div>
          <button 
            onClick={handleConfirmOrder}
            className="w-full bg-[#0a192f] text-white py-6 rounded-[2rem] font-black flex items-center justify-center gap-4 shadow-2xl active:scale-95 transition-all text-xl"
          >
            Mandar pro Dash!
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="3">
               <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32 relative">
      {/* Category Tabs Sticky */}
      <div className="sticky top-0 z-[40] bg-white/95 backdrop-blur-md px-8 py-4 border-b border-slate-50 shadow-sm flex gap-4 overflow-x-auto no-scrollbar">
        {[
          { id: 'drinks', label: 'Bebidas', icon: '☕' },
          { id: 'pasta', label: 'Massas', icon: '🍝' },
          { id: 'dessert', label: 'Doces', icon: '🍰' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => scrollToCategory(cat.id as any)}
            className={`shrink-0 px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border-2 ${
              activeCategory === cat.id 
              ? 'bg-[#0a192f] text-white border-[#0a192f] shadow-lg' 
              : 'bg-slate-50 text-slate-400 border-slate-50'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="px-8 py-10 flex flex-col gap-14">
        {/* Em Alta Highlights */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black italic text-[#0a192f] tracking-tighter">Em Alta ⚡</h2>
            <div className="w-10 h-1 bg-[#ff5f00] rounded-full"></div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-6 no-scrollbar snap-x">
            {MENU_ITEMS.filter(i => i.highlights).map(item => (
              <div key={item.id} className="min-w-[240px] bg-white p-5 rounded-[3rem] shadow-xl border border-slate-50 snap-center">
                <div className="relative h-48 w-full mb-6 rounded-[2.5rem] overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-2xl text-[11px] font-black text-[#0a192f] shadow-lg">R$ {item.price.toFixed(2)}</div>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h4 className="font-black text-[#0a192f] text-lg mb-2 italic tracking-tight">{item.name}</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed mb-6 h-8 line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => addToCart(item.id)}
                  className="w-full bg-slate-50 text-[#0a192f] py-4 rounded-[1.5rem] text-xs font-black flex items-center justify-center gap-2 hover:bg-[#ff5f00] hover:text-white transition-all border border-slate-100"
                >
                  <span className="text-xl">+</span> Add Dash
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* BEBIDAS Section */}
        <div ref={categoryRefs.drinks}>
          <div className="flex items-center gap-4 mb-8">
             <h3 className="text-2xl font-black italic text-[#0a192f] tracking-tighter">Bebidas ☕</h3>
             <span className="bg-slate-100 text-slate-400 text-[9px] px-2 py-1 rounded-lg font-black">{MENU_ITEMS.filter(i => i.category === 'drinks').length} itens</span>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {MENU_ITEMS.filter(i => i.category === 'drinks' && !i.highlights).map(renderItemCard)}
          </div>
        </div>

        {/* MASSAS Section */}
        <div ref={categoryRefs.pasta}>
          <div className="flex items-center gap-4 mb-8">
             <h3 className="text-2xl font-black italic text-[#0a192f] tracking-tighter">Massas 🍝</h3>
             <span className="bg-slate-100 text-slate-400 text-[9px] px-2 py-1 rounded-lg font-black">{MENU_ITEMS.filter(i => i.category === 'pasta').length} itens</span>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {MENU_ITEMS.filter(i => i.category === 'pasta' && !i.highlights).map(renderItemCard)}
          </div>
        </div>

        {/* DOCES Section */}
        <div ref={categoryRefs.dessert}>
          <div className="flex items-center gap-4 mb-8">
             <h3 className="text-2xl font-black italic text-[#0a192f] tracking-tighter">Doces 🍰</h3>
             <span className="bg-slate-100 text-slate-400 text-[9px] px-2 py-1 rounded-lg font-black">{MENU_ITEMS.filter(i => i.category === 'dessert').length} itens</span>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {MENU_ITEMS.filter(i => i.category === 'dessert' && !i.highlights).map(renderItemCard)}
          </div>
        </div>
      </div>

      {cartCount > 0 && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[100]">
          <button 
            onClick={() => setView('cart')}
            className="w-full bg-[#0a192f] text-white px-8 py-6 rounded-[2.5rem] shadow-2xl flex items-center justify-between group active:scale-95 transition-all border border-white/10"
          >
            <div className="flex items-center gap-5">
              <div className="bg-[#ff5f00] w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm italic shadow-lg shadow-orange-500/20">
                {cartCount}
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-black opacity-40 leading-none mb-1">Finalizar Dash</p>
                <p className="text-xl font-black italic tracking-tighter">R$ {cartTotal.toFixed(2)}</p>
              </div>
            </div>
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#ff5f00] group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" strokeWidth="3">
               <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
