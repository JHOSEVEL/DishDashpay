
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

const CreateMenu: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-[#0a192f] p-8 flex justify-between items-center rounded-b-[2.5rem] shadow-xl">
        <Logo size="sm" theme="dark" />
        <button 
          onClick={() => navigate('/admin')}
          className="bg-white/10 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest"
        >
          Pular para Painel
        </button>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full p-6 -mt-6">
        <div className="bg-white rounded-[3rem] shadow-2xl p-8 border border-slate-100 animate-in slide-in-from-bottom duration-500">
          <div className="flex items-center gap-2 mb-8">
            <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-[#ff5f00]' : 'bg-slate-100'}`}></div>
            <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-[#ff5f00]' : 'bg-slate-100'}`}></div>
            <div className={`h-1.5 flex-1 rounded-full ${step >= 3 ? 'bg-[#ff5f00]' : 'bg-slate-100'}`}></div>
          </div>

          <div className="text-center mb-10">
            <span className="text-[10px] font-black uppercase text-[#ff5f00] tracking-widest block mb-2">Bem-vindo ao Dash!</span>
            <h2 className="text-3xl font-black text-[#0a192f] italic tracking-tighter">Crie seu Cardápio</h2>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-50 rounded-3xl p-6 border border-dashed border-slate-200 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-[#ff5f00] transition-colors">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ff5f00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="font-bold text-[#0a192f]">Adicionar Primeiro Item</p>
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">Sabor, Preço e Foto</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase text-slate-300 tracking-widest">Dicas DishDash</h4>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#ff5f00] flex items-center justify-center shrink-0 font-black text-xs">01</div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Use fotos de alta qualidade para aumentar as vendas em até <span className="text-[#ff5f00] font-bold">40%</span>.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#ff5f00] flex items-center justify-center shrink-0 font-black text-xs">02</div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Crie categorias claras (Café, Lanches, Sobremesas) para agilizar a escolha.</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/admin')}
            className="w-full bg-[#0a192f] text-white py-6 rounded-[2rem] font-black text-lg shadow-xl active:scale-95 transition-all mt-12"
          >
            Finalizar Configuração
          </button>
        </div>
      </main>

      <footer className="p-8 text-center">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest italic">Dash Setup Assistant</p>
      </footer>
    </div>
  );
};

export default CreateMenu;
