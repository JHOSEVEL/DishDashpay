
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de login bem-sucedido
    // Em um cenário real, aqui haveria a validação com a API
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      {/* Header com branding Dash */}
      <div className="w-full max-w-md bg-[#0a192f] pt-16 pb-24 px-8 rounded-b-[4rem] flex flex-col items-center shadow-2xl relative z-0">
        <Logo theme="dark" size="lg" className="mb-6 scale-110" />
        <div className="flex flex-col items-center gap-2">
          <p className="text-[#ff5f00] text-[10px] font-black uppercase tracking-[0.4em]">Partner Portal</p>
          <div className="h-1 w-8 bg-white/10 rounded-full"></div>
        </div>
      </div>

      {/* Card de Login */}
      <div className="w-[90%] max-w-md bg-white -mt-16 mb-10 rounded-[3.5rem] shadow-2xl p-10 z-10 border border-slate-100 animate-in slide-in-from-bottom duration-700">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-[#0a192f] mb-3 tracking-tighter italic">Bem-vindo de volta!</h2>
          <p className="text-slate-400 text-sm font-medium">Acesse seu terminal de comando Dash.</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          {/* Email */}
          <div>
            <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest mb-3 ml-2">Email de Acesso</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-[#ff5f00] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@dash.com"
                className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-[#ff5f00]/5 focus:border-[#ff5f00] transition-all"
              />
            </div>
          </div>

          {/* Senha */}
          <div>
            <div className="flex justify-between items-center mb-3 ml-2 pr-2">
              <label className="block text-[10px] font-black text-[#0a192f] uppercase tracking-widest">Senha secreta</label>
              <button type="button" className="text-[10px] font-black text-[#ff5f00] uppercase tracking-widest hover:opacity-70">Esqueci</button>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-[#ff5f00] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <input 
                required
                type={showPassword ? 'text' : 'password'} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-16 pr-16 py-5 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-[#ff5f00]/5 focus:border-[#ff5f00] transition-all"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-6 flex items-center text-slate-300 hover:text-slate-500 transition-colors"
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

          {/* Manter Conectado */}
          <div className="flex items-center gap-3 ml-2">
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ff5f00]"></div>
              <span className="ml-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Manter conectado</span>
            </label>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#0a192f] text-white py-6 rounded-[2rem] font-black text-lg shadow-2xl hover:bg-[#ff5f00] transition-all active:scale-95 mt-4 flex items-center justify-center gap-3 group"
          >
            Acessar Terminal
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-50 text-center">
          <p className="text-sm font-medium text-slate-400">
            Ainda não é parceiro? <br/>
            <button 
              onClick={() => navigate('/register')}
              className="text-[#ff5f00] font-black uppercase tracking-widest text-xs mt-2 hover:underline"
            >
              Crie sua conta agora
            </button>
          </p>
        </div>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-slate-300 hover:text-[#0a192f] transition-colors font-black text-[10px] uppercase tracking-widest mb-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7" />
        </svg>
        Voltar ao Início
      </button>

      <footer className="text-center py-6">
        <p className="text-[9px] text-slate-200 font-black uppercase tracking-[0.5em]">Dash Security Protocol v4.2</p>
      </footer>
    </div>
  );
};

export default Login;
