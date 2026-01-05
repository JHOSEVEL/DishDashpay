
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

const BusinessRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [businessType, setBusinessType] = useState<'restaurante' | 'cafe' | 'hamburgueria'>('restaurante');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de cadastro
    navigate('/create-menu');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      {/* Header com gradiente Navy */}
      <div className="w-full max-w-md bg-[#0a192f] pt-12 pb-20 px-8 rounded-b-[3rem] flex flex-col items-center shadow-2xl relative z-0">
        <Logo theme="dark" size="md" className="mb-4" />
        <p className="text-white/60 text-sm font-medium">Parceiros de Negócio</p>
      </div>

      {/* Card de Cadastro */}
      <div className="w-[90%] max-w-md bg-white -mt-12 mb-10 rounded-[3rem] shadow-xl p-8 z-10 border border-slate-100 animate-in slide-in-from-bottom duration-700">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-[#0a192f] mb-2 tracking-tighter">Cadastre seu Negócio</h2>
          <p className="text-slate-400 text-sm">Junte-se a milhares de estabelecimentos.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Nome do Estabelecimento */}
          <div>
            <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-2 ml-1">Nome do Estabelecimento</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-[#ff5f00] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                </svg>
              </div>
              <input 
                required
                type="text" 
                placeholder="Ex: Burger King"
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5f00]/20 focus:border-[#ff5f00] transition-all"
              />
            </div>
          </div>

          {/* Tipo de Negócio */}
          <div>
            <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-3 ml-1">Tipo de Negócio</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'restaurante', icon: '🍴', label: 'Restaurante' },
                { id: 'cafe', icon: '☕', label: 'Café' },
                { id: 'hamburgueria', icon: '🍔', label: 'Hamburgueria' }
              ].map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setBusinessType(type.id as any)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
                    businessType === type.id 
                    ? 'border-[#ff5f00] bg-orange-50/50' 
                    : 'border-slate-50 bg-slate-50 text-slate-400'
                  }`}
                >
                  <span className="text-2xl mb-1">{type.icon}</span>
                  <span className={`text-[10px] font-bold ${businessType === type.id ? 'text-[#ff5f00]' : 'text-slate-400'}`}>{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Responsável e Telefone */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-2 ml-1">Responsável</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <input 
                  required
                  type="text" 
                  placeholder="Seu nome"
                  className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-[1.2rem] text-xs focus:outline-none focus:border-[#ff5f00] transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-2 ml-1">Telefone</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <input 
                  required
                  type="text" 
                  placeholder="(11) 99999-9999"
                  className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-[1.2rem] text-xs focus:outline-none focus:border-[#ff5f00] transition-all"
                />
              </div>
            </div>
          </div>

          {/* Email Comercial */}
          <div>
            <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-2 ml-1">Email Comercial</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <input 
                required
                type="email" 
                placeholder="contato@empresa.com"
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-sm focus:outline-none focus:border-[#ff5f00] transition-all"
              />
            </div>
          </div>

          {/* Senha */}
          <div>
            <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-2 ml-1">Senha</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <input 
                required
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••"
                className="w-full pl-14 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-sm focus:outline-none focus:border-[#ff5f00] transition-all"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-5 flex items-center text-slate-300 hover:text-slate-500 transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#ff5f00] text-white py-6 rounded-[2rem] font-black text-lg shadow-xl shadow-orange-500/20 active:scale-95 transition-all mt-4"
          >
            Criar Conta
          </button>

          <p className="text-center text-sm font-medium text-slate-500">
            Já tem uma conta? <button type="button" onClick={() => navigate('/login')} className="text-[#ff5f00] font-bold hover:underline">Faça login</button>
          </p>
        </form>
      </div>

      {/* Footer Legal */}
      <footer className="w-full flex flex-col items-center py-8">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.2em] mb-4">
          © 2023 DishDash Inc. Todos os direitos reservados.
        </p>
        <div className="flex gap-6 text-[11px] font-bold text-slate-400">
          <button className="hover:text-[#ff5f00] transition-colors">Termos</button>
          <button className="hover:text-[#ff5f00] transition-colors">Privacidade</button>
          <button className="hover:text-[#ff5f00] transition-colors">Ajuda</button>
        </div>
      </footer>
    </div>
  );
};

export default BusinessRegistration;
