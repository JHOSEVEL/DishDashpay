
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TABLES_COUNT } from '../constants';
import { db } from '../services/db';
import { TableStatus } from '../types';
import Logo from './Logo';

const TableSelection: React.FC = () => {
  const navigate = useNavigate();
  const [lastTableId, setLastTableId] = useState<string | null>(null);
  const [isTableInUse, setIsTableInUse] = useState(false);
  const [tablesData, setTablesData] = useState<Record<string, any>>(db.getAllTables().reduce((acc, t) => ({ ...acc, [t.id_mesa]: t }), {}));

  useEffect(() => {
    // Pegamos a mesa que o usuário estava acessando
    const savedTableId = localStorage.getItem('dash_current_table');
    if (savedTableId) {
      setLastTableId(savedTableId);
    }

    const updateData = (tables: Record<string, any>) => {
      setTablesData(tables);
      
      const currentSavedId = localStorage.getItem('dash_current_table');
      if (currentSavedId) {
        const table = tables[currentSavedId];
        
        // REGRA CRÍTICA: Se a mesa que era "minha" agora está DISPONÍVEL, 
        // significa que o Admin liberou ela. Devemos limpar a sessão local.
        if (table && table.status === TableStatus.DISPONIVEL) {
          localStorage.removeItem('dash_current_table');
          setLastTableId(null);
          setIsTableInUse(false);
        } else if (table) {
          setIsTableInUse(true);
          setLastTableId(currentSavedId);
        }
      }
    };

    // Estado inicial
    const currentTables = db.getAllTables().reduce((acc, t) => ({ ...acc, [t.id_mesa]: t }), {});
    updateData(currentTables);

    // Escuta mudanças em tempo real (ex: quando o admin libera a mesa)
    return db.subscribe(updateData);
  }, []);

  const tables = Array.from({ length: TABLES_COUNT }, (_, i) => 
    (i + 1).toString().padStart(2, '0')
  );

  const handleTableClick = (id: string) => {
    localStorage.setItem('dash_current_table', id);
    setLastTableId(id);
    navigate(`/mesa/${id}`);
  };

  const handleReleaseTable = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    db.confirmPayment(id);
    // O subscribe acima cuidará de limpar o localStorage e o estado visual
  };

  return (
    <div className="min-h-screen bg-[#0a192f] flex flex-col items-center p-6 lg:p-8 animate-in fade-in duration-700">
      <header className="w-full max-w-md flex flex-col items-center mb-10 lg:mb-16 mt-6 lg:mt-10">
        <Logo size="lg" theme="dark" className="mb-6 lg:mb-8 scale-90 lg:scale-110" />
        <div className="flex flex-col items-center gap-3">
          <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] text-center">Simulador de Acesso</p>
          <button 
            onClick={() => navigate('/login')}
            className="text-[#ff5f00] text-[10px] font-black uppercase tracking-widest hover:underline"
          >
            Acesso Restrito ao Parceiro
          </button>
        </div>
      </header>

      {/* Grid de Mesas */}
      <div className="w-full max-w-md grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6 mb-12">
        {tables.map((id) => {
          const tableData = tablesData[id];
          const isSelected = lastTableId === id;
          const status = tableData?.status || TableStatus.DISPONIVEL;
          const isInUse = status !== TableStatus.DISPONIVEL;

          return (
            <button
              key={id}
              onClick={() => handleTableClick(id)}
              className={`relative aspect-square border rounded-[2rem] flex flex-col items-center justify-center gap-1 shadow-lg hover:scale-105 active:scale-95 transition-all group overflow-hidden ${
                isSelected 
                ? 'bg-[#ff5f00]/10 border-[#ff5f00]' 
                : 'bg-white/5 border-white/10 hover:bg-[#ff5f00] hover:border-[#ff5f00]'
              }`}
            >
              {/* Botão de Liberação rápida para "Sua Mesa" no simulador */}
              {isSelected && isInUse && (
                <div 
                  onClick={(e) => handleReleaseTable(e, id)}
                  className="absolute top-3 right-3 z-20 group/release"
                  title="Liberar mesa agora"
                >
                  <div className="bg-[#ff5f00] text-white p-2 rounded-xl shadow-lg hover:bg-white hover:text-[#ff5f00] transition-all transform active:scale-90">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}

              <div className="flex flex-col items-center relative z-10">
                <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${isSelected ? 'text-[#ff5f00]' : 'text-white/30 group-hover:text-white/60'}`}>
                  {isSelected ? 'Sua Mesa' : 'Mesa'}
                </span>
                <span className="text-3xl lg:text-4xl font-logo italic text-white group-hover:scale-110 transition-transform">{id}</span>
              </div>
              
              {isInUse && (
                <div className="flex flex-col items-center gap-2 mt-2">
                   <div className="flex gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${status === TableStatus.PAGO ? 'bg-emerald-500' : 'bg-[#ff5f00]'}`}></div>
                   </div>
                   {isSelected && (
                     <span className={`text-[7px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${status === TableStatus.PAGO ? 'bg-emerald-500/20 text-emerald-500' : 'bg-[#ff5f00]/20 text-[#ff5f00]'}`}>
                       {status === TableStatus.PAGO ? 'Paga ✓' : 'Em Uso'}
                     </span>
                   )}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <footer className="mt-auto w-full max-w-md flex flex-col gap-6 pb-6">
        <div className="h-px bg-white/5 w-full"></div>
        
        <div className="flex justify-between items-center px-2">
          <button 
            onClick={() => navigate('/admin')}
            className="text-[10px] font-black uppercase tracking-[0.1em] text-white/20 hover:text-white transition-colors"
          >
            Terminal Admin
          </button>

          {/* Atalho de Pagamento dinâmico: Só aparece se a mesa salva estiver realmente em uso */}
          {lastTableId && isTableInUse && (
            <button 
              onClick={() => navigate(`/mesa/${lastTableId}?view=pay`)}
              className="flex items-center gap-2 bg-[#ff5f00] text-white px-5 py-3 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-orange-500/30 active:scale-95 transition-all animate-in slide-in-from-bottom-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
              </svg>
              Pagar Mesa {lastTableId}
            </button>
          )}

          <div className="flex gap-2 items-center">
            <div className={`w-2 h-2 rounded-full ${isTableInUse ? 'bg-[#ff5f00] animate-pulse' : 'bg-white/10'}`}></div>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white/10 rounded-full"></div>
              <div className="w-1 h-1 bg-white/10 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TableSelection;
