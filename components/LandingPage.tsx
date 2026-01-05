
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a192f] flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Elementos decorativos de fundo para passar agilidade */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-[#ff5f00] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-[#ff5f00] rounded-full blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Speed lines decorativas */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-1 bg-white rounded-full rotate-[-15deg]"></div>
        <div className="absolute top-40 right-20 w-60 h-1.5 bg-white rounded-full rotate-[-15deg]"></div>
        <div className="absolute bottom-40 left-30 w-32 h-1 bg-[#ff5f00] rounded-full rotate-[-15deg]"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
        <Logo size="lg" theme="dark" className="mb-12 scale-125 lg:scale-150 transition-transform duration-1000" />
        
        <h1 className="text-4xl lg:text-5xl font-black text-white italic tracking-tighter mb-6 leading-none">
          AGILIDADE QUE <br/>
          <span className="text-[#ff5f00]">TRANSFORMA.</span>
        </h1>
        
        <p className="text-white/40 text-sm font-medium mb-12 max-w-[280px] leading-relaxed">
          A plataforma premium de gestão que coloca seu estabelecimento na velocidade Dash.
        </p>

        <div className="flex flex-col gap-4 w-full">
          <button 
            onClick={() => navigate('/register')}
            className="w-full bg-[#ff5f00] text-white py-6 rounded-[2rem] font-black text-lg shadow-2xl shadow-orange-500/30 hover:bg-orange-600 transition-all active:scale-95 group flex items-center justify-center gap-3"
          >
            Cadastrar meu Negócio
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          <button 
            onClick={() => navigate('/selection')}
            className="w-full bg-white/5 border border-white/10 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-white/10 transition-all active:scale-95"
          >
            Acessar como Cliente
          </button>
        </div>

        <div className="mt-16 flex items-center gap-4 text-white/20">
          <div className="h-px w-12 bg-current"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Fast Service Experience</span>
          <div className="h-px w-12 bg-current"></div>
        </div>
      </main>

      <footer className="absolute bottom-8 text-center">
        <p className="text-white/10 text-[9px] font-black uppercase tracking-widest">
          DishDash Technology & Logistics v4.0
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
