
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { Table, TableStatus } from '../types';
import Logo from './Logo';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [tables, setTables] = useState<Table[]>(db.getAllTables());
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [qrModal, setQrModal] = useState<string | null>(null);
  
  const prevTablesRef = useRef<Table[]>(tables);

  useEffect(() => {
    return db.subscribe((updatedTables) => {
      const list = Object.values(updatedTables).sort((a, b) => a.id_mesa.localeCompare(b.id_mesa));
      setTables(list);
      prevTablesRef.current = list;
      if (selectedTable) {
        const updated = updatedTables[selectedTable.id_mesa];
        // Se a mesa foi liberada (voltou a ficar disponível), fechamos o modal
        if (updated.status === TableStatus.DISPONIVEL) {
          setSelectedTable(null);
        } else {
          setSelectedTable(updated);
        }
      }
    });
  }, [selectedTable]);

  const getTableUrl = (id: string, view?: 'pay') => {
    const baseUrl = window.location.href.split('#')[0];
    const path = `#/mesa/${id}${view ? `?view=${view}` : ''}`;
    return `${baseUrl}${path}`;
  };

  const getQrUrl = (id: string, view?: 'pay') => {
    const data = encodeURIComponent(getTableUrl(id, view));
    return `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${data}&bgcolor=ffffff&color=ff5f00&margin=10`;
  };

  const handleReleaseTable = (id: string) => {
    db.confirmPayment(id);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 lg:p-12 overflow-x-hidden">
      {/* Header Responsivo */}
      <header className="mb-10 lg:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="flex flex-col gap-6 lg:gap-8">
          <div className="flex gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
            <button 
              onClick={() => navigate('/')}
              className="shrink-0 flex items-center gap-2 bg-white px-4 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-[#0a192f] border border-slate-100 shadow-sm transition-all"
            >
              Início
            </button>
            <button 
              onClick={() => navigate('/cozinha')}
              className="shrink-0 flex items-center gap-2 bg-[#0a192f] text-white px-4 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-[#ff5f00] transition-all shadow-sm"
            >
              Cozinha 🔪
            </button>
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-[#ff5f00] animate-ping"></div>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Dash Terminal v3.0</span>
            </div>
            <Logo size="md" className="lg:scale-110 lg:origin-left" />
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex bg-[#0a192f] p-2 lg:p-4 rounded-3xl lg:rounded-[2.5rem] shadow-xl border border-white/5 overflow-x-auto no-scrollbar">
          {[
            { label: 'Fila', color: 'bg-[#ff5f00]', count: tables.filter(t => t.status === TableStatus.EM_PREPARO || t.status === TableStatus.PRONTO).length },
            { label: 'Pagas', color: 'bg-emerald-500', count: tables.filter(t => t.status === TableStatus.PAGO).length },
            { label: 'Em Uso', color: 'bg-red-500', count: tables.filter(t => t.status === TableStatus.OCUPADA || t.status === TableStatus.PAGAMENTO_PENDENTE).length }
          ].map((stat, idx) => (
            <div key={stat.label} className={`px-6 lg:px-10 py-1 lg:py-2 flex flex-col items-center border-white/5 ${idx !== 2 ? 'border-r' : ''}`}>
              <span className="text-[8px] font-black uppercase text-white/30 tracking-widest mb-1">{stat.label}</span>
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${stat.color}`}></div>
                <span className="text-xl lg:text-3xl font-logo text-white italic leading-none">{stat.count}</span>
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Grid de Mesas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-8 pb-10">
        {tables.map(table => (
          <div
            key={table.id_mesa}
            className={`group relative rounded-[2.5rem] lg:rounded-[3rem] border-2 transition-all duration-500 p-5 lg:p-8 flex flex-col min-h-[240px] lg:min-h-[320px] overflow-hidden ${
              table.status === TableStatus.DISPONIVEL ? 'bg-white border-slate-100 shadow-sm' :
              table.status === TableStatus.EM_PREPARO ? 'bg-[#0a192f] border-[#ff5f00] shadow-xl shadow-orange-500/10' :
              table.status === TableStatus.PRONTO ? 'bg-emerald-50 border-emerald-500 shadow-lg' :
              table.status === TableStatus.OCUPADA || table.status === TableStatus.PAGAMENTO_PENDENTE ? 'bg-red-50 border-red-500' :
              table.status === TableStatus.PAGO ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-500/10' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex justify-between items-start mb-6 lg:mb-10">
              <div>
                <span className={`text-[8px] font-black uppercase tracking-widest block mb-0.5 ${table.status === TableStatus.EM_PREPARO ? 'text-white/40' : 'text-slate-300'}`}>Mesa</span>
                <span className={`text-4xl lg:text-6xl font-logo italic tracking-tighter leading-none ${table.status === TableStatus.EM_PREPARO ? 'text-white' : 'text-[#0a192f]'}`}>{table.id_mesa}</span>
              </div>
              <button 
                onClick={() => setQrModal(table.id_mesa)}
                className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl flex items-center justify-center transition-all ${table.status === TableStatus.EM_PREPARO ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 lg:h-6 lg:w-6 fill-none stroke-current" strokeWidth="2.5">
                   <rect x="3" y="3" width="7" height="7" rx="1" />
                   <rect x="14" y="3" width="7" height="7" rx="1" />
                   <rect x="3" y="14" width="7" height="7" rx="1" />
                   <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </button>
            </div>

            <div className="mb-6 lg:mb-10 flex-1">
              <span className={`inline-block text-[7px] lg:text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full mb-3 ${
                 table.status === TableStatus.DISPONIVEL ? 'bg-slate-50 text-slate-400' :
                 table.status === TableStatus.EM_PREPARO ? 'bg-[#ff5f00] text-white' :
                 table.status === TableStatus.PRONTO ? 'bg-emerald-500 text-white' :
                 table.status === TableStatus.OCUPADA || table.status === TableStatus.PAGAMENTO_PENDENTE ? 'bg-red-500 text-white' :
                 'bg-emerald-600 text-white animate-pulse'
              }`}>
                {table.status === TableStatus.PAGO ? 'Mesa Paga ✓' : table.status.replace('_', ' ')}
              </span>
              <div className={`text-lg lg:text-2xl font-black italic tracking-tighter ${table.status === TableStatus.EM_PREPARO ? 'text-white' : 'text-[#0a192f]'}`}>
                R$ {table.total_acumulado.toFixed(2)}
              </div>
            </div>

            {table.status === TableStatus.PAGO ? (
              <button
                onClick={() => handleReleaseTable(table.id_mesa)}
                className="w-full py-4 lg:py-5 rounded-2xl lg:rounded-3xl font-black text-[9px] uppercase tracking-widest bg-emerald-600 text-white shadow-xl shadow-emerald-500/20 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Liberar Mesa
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </button>
            ) : (
              <button
                onClick={() => setSelectedTable(table)}
                className={`w-full py-4 lg:py-5 rounded-2xl lg:rounded-3xl font-black text-[9px] uppercase tracking-widest transition-all active:scale-95 ${
                  table.status === TableStatus.EM_PREPARO ? 'bg-white text-[#0a192f]' : 
                  table.status === TableStatus.OCUPADA || table.status === TableStatus.PAGAMENTO_PENDENTE ? 'bg-red-600 text-white' :
                  table.status === TableStatus.PRONTO ? 'bg-emerald-600 text-white' :
                  'bg-[#0a192f] text-white hover:bg-slate-800'
                }`}
                disabled={table.status === TableStatus.DISPONIVEL && table.total_acumulado === 0}
              >
                Gerenciar
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Modal QR Code */}
      {qrModal && (
        <div className="fixed inset-0 bg-[#0a192f]/95 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in">
          <div className="bg-white rounded-[2.5rem] lg:rounded-[4rem] p-8 lg:p-12 max-w-2xl w-full text-center shadow-2xl relative">
            <button onClick={() => setQrModal(null)} className="absolute top-6 right-8 text-slate-300 text-4xl">&times;</button>
            <Logo size="sm" className="justify-center mb-4" />
            <h3 className="text-4xl lg:text-5xl font-logo italic text-[#0a192f] mb-8 tracking-tighter">Mesa {qrModal}</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mb-8">
              <div className="flex flex-col items-center p-4 bg-slate-50 rounded-3xl border border-slate-100">
                <img src={getQrUrl(qrModal)} alt="QR Menu" className="w-32 lg:w-48 mb-4 shadow-sm rounded-xl" />
                <span className="bg-[#ff5f00] text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">Menu Cliente</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-slate-50 rounded-3xl border border-slate-100">
                <img src={getQrUrl(qrModal, 'pay')} alt="QR Pay" className="w-32 lg:w-48 mb-4 shadow-sm rounded-xl" />
                <span className="bg-[#0a192f] text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">Atalho Pagamento</span>
              </div>
            </div>

            <button onClick={() => window.print()} className="w-full bg-[#ff5f00] text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
               Imprimir Kit de Mesa
            </button>
          </div>
        </div>
      )}

      {/* Modal de Gerenciamento Detalhado */}
      {selectedTable && (
        <div className="fixed inset-0 bg-[#0a192f]/80 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4 z-[90] animate-in slide-in-from-bottom">
          <div className="bg-white rounded-t-[2.5rem] lg:rounded-[4rem] shadow-2xl max-w-xl w-full flex flex-col max-h-[90vh]">
            <div className="p-8 lg:p-12 border-b border-slate-50 flex justify-between items-start shrink-0">
              <h3 className="text-3xl lg:text-5xl font-logo italic text-[#0a192f] tracking-tighter leading-none">Mesa {selectedTable.id_mesa}</h3>
              <button onClick={() => setSelectedTable(null)} className="text-slate-200 text-4xl font-light hover:text-slate-400 transition-colors">&times;</button>
            </div>
            
            <div className="p-8 lg:p-12 overflow-y-auto custom-scroll space-y-6 flex-1">
              {selectedTable.lista_pedidos.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#0a192f] font-black text-xs">{item.quantity}x</span>
                    <span className="font-bold text-slate-800 text-sm">{item.name}</span>
                  </div>
                  <span className="text-[#0a192f] font-black italic">R$ {(item.quantity * item.price).toFixed(2)}</span>
                </div>
              ))}
              {selectedTable.lista_pedidos.length === 0 && (
                <div className="text-center py-10 text-slate-300 font-bold italic uppercase tracking-widest text-xs">Nenhum pedido registrado</div>
              )}
            </div>

            <div className="p-8 lg:p-12 bg-slate-50 border-t border-slate-100 space-y-6 shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Acumulado</span>
                <span className="text-3xl lg:text-5xl font-black text-[#ff5f00] italic tracking-tighter">R$ {selectedTable.total_acumulado.toFixed(2)}</span>
              </div>
              <div className="flex flex-col gap-3 pb-6 lg:pb-0">
                {(selectedTable.status === TableStatus.EM_PREPARO || selectedTable.status === TableStatus.PRONTO) && (
                  <button onClick={() => { db.markAsServed(selectedTable.id_mesa); }} className="w-full bg-[#ff5f00] text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-orange-500/20 active:scale-95 transition-all">Marcar como Entregue</button>
                )}
                
                {selectedTable.status === TableStatus.PAGO ? (
                  <button onClick={() => handleReleaseTable(selectedTable.id_mesa)} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    Liberar e Disponibilizar Mesa
                  </button>
                ) : (
                  <button onClick={() => handleReleaseTable(selectedTable.id_mesa)} className="w-full bg-[#0a192f] text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-900 transition-all active:scale-95">Liberar Mesa (Forçar Reset)</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
