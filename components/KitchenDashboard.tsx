
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { Table, TableStatus } from '../types';
import Logo from './Logo';

type KitchenTab = 'waiting' | 'ready' | 'delivered';

const KitchenDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [tables, setTables] = useState<Table[]>([]);
  const [checkedItems, setCheckedItems] = useState<Record<string, string[]>>({});
  const [activeTab, setActiveTab] = useState<KitchenTab>('waiting');

  useEffect(() => {
    setTables(db.getAllTables());
    return db.subscribe((updatedTables) => {
      const list = Object.values(updatedTables).sort((a, b) => b.lastUpdate - a.lastUpdate);
      setTables(list);
    });
  }, []);

  const ordersWaiting = tables.filter(t => t.status === TableStatus.EM_PREPARO);
  const ordersReady = tables.filter(t => t.status === TableStatus.PRONTO);
  const ordersDelivered = tables.filter(t => t.status === TableStatus.OCUPADA || t.status === TableStatus.PAGAMENTO_PENDENTE || t.status === TableStatus.PAGO);

  const toggleItem = (tableId: string, itemIdx: number) => {
    const key = `${tableId}-${itemIdx}`;
    setCheckedItems(prev => ({
      ...prev,
      [tableId]: prev[tableId]?.includes(key) 
        ? prev[tableId].filter(i => i !== key)
        : [...(prev[tableId] || []), key]
    }));
  };

  const handleMarkReady = (id: string) => {
    db.markAsReady(id);
    const newChecked = { ...checkedItems };
    delete newChecked[id];
    setCheckedItems(newChecked);
  };

  const handleMarkDelivered = (id: string) => {
    db.markAsServed(id);
  };

  const ColumnHeader = ({ title, count, color, active, onClick, type }: any) => (
    <button 
      onClick={onClick}
      className={`flex-1 lg:flex-none flex items-center justify-center gap-2 py-4 px-2 border-b-2 transition-all lg:hidden ${
        active ? `border-${color} bg-${color}/5 text-${color}` : 'border-transparent text-white/40'
      }`}
    >
      <span className="text-[10px] font-black uppercase tracking-widest">{title}</span>
      <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${active ? `bg-${color} text-white` : 'bg-white/5 text-white/20'}`}>
        {count}
      </span>
    </button>
  );

  const OrderList = ({ list, type }: { list: Table[], type: KitchenTab }) => {
    if (list.length === 0) {
      return (
        <div className="h-full flex flex-col items-center justify-center opacity-10 py-20">
          <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d={type === 'waiting' ? "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" : "M5 13l4 4L19 7"} />
          </svg>
          <p className="font-logo italic">Lista vazia</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {list.map(order => (
          <div key={order.id_mesa} className={`bg-white/[0.02] rounded-[2rem] border border-white/[0.05] p-5 lg:p-6 animate-in slide-in-from-bottom-4 duration-300 ${type === 'ready' ? 'border-emerald-500/10 bg-emerald-500/5' : ''}`}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Mesa</span>
                <h3 className="text-3xl lg:text-4xl font-logo italic text-white tracking-tighter leading-none">{order.id_mesa}</h3>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Status</span>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${type === 'waiting' ? 'text-[#ff5f00] bg-orange-500/10' : 'text-emerald-500 bg-emerald-500/10'}`}>
                  {type === 'waiting' ? `${Math.floor((Date.now() - order.lastUpdate) / 60000)}m aguardando` : 'Finalizado'}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              {order.lista_pedidos.map((item, idx) => {
                const isChecked = checkedItems[order.id_mesa]?.includes(`${order.id_mesa}-${idx}`);
                return (
                  <div 
                    key={idx} 
                    onClick={() => type === 'waiting' && toggleItem(order.id_mesa, idx)}
                    className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${isChecked ? 'bg-emerald-500/10 opacity-40' : 'bg-white/5'} ${type === 'waiting' ? 'cursor-pointer hover:bg-white/10' : ''}`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-[10px] ${isChecked || type !== 'waiting' ? 'bg-emerald-500' : 'bg-[#ff5f00]'}`}>
                      {item.quantity}
                    </div>
                    <span className={`text-sm font-bold flex-1 ${isChecked ? 'line-through text-white/20' : 'text-white/90'}`}>{item.name}</span>
                  </div>
                );
              })}
            </div>

            {type === 'waiting' && (
              <button 
                onClick={() => handleMarkReady(order.id_mesa)}
                className="w-full bg-[#ff5f00] hover:bg-[#ff7a29] py-4 lg:py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-orange-500/10 active:scale-95"
              >
                Pronto para Servir
              </button>
            )}

            {type === 'ready' && (
              <button 
                onClick={() => handleMarkDelivered(order.id_mesa)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 py-4 lg:py-5 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-emerald-500/10 active:scale-95"
              >
                Confirmar Entrega
              </button>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#051121] text-white flex flex-col font-sans select-none overflow-x-hidden">
      {/* Header Responsivo */}
      <header className="p-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6 w-full lg:w-auto">
          <Logo size="sm" theme="dark" />
          <div className="h-8 w-px bg-white/10 hidden lg:block"></div>
          <div>
            <h1 className="text-xl lg:text-2xl font-black italic tracking-tighter uppercase leading-none">Dash Kitchen</h1>
            <p className="text-[9px] font-bold text-[#ff5f00] uppercase tracking-widest mt-1">Terminal de Produção</p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full lg:w-auto overflow-x-auto lg:overflow-visible no-scrollbar">
          <div className="flex bg-[#0a192f] border border-white/5 rounded-2xl overflow-hidden shrink-0">
            <div className="px-5 lg:px-8 py-2.5 flex flex-col items-center border-r border-white/5">
              <span className="text-[7px] font-black text-white/40 uppercase tracking-widest mb-0.5">Fila</span>
              <span className="text-xl font-logo italic text-[#ff5f00]">{ordersWaiting.length}</span>
            </div>
            <div className="px-5 lg:px-8 py-2.5 flex flex-col items-center">
              <span className="text-[7px] font-black text-white/40 uppercase tracking-widest mb-0.5">Total</span>
              <span className="text-xl font-logo italic text-white">{ordersDelivered.length}</span>
            </div>
          </div>
          
          <button 
            onClick={() => navigate('/admin')}
            className="bg-[#1e293b] hover:bg-[#334155] px-6 py-4 rounded-2xl text-[9px] font-black uppercase tracking-[0.1em] transition-all whitespace-nowrap"
          >
            Sair do Terminal
          </button>
        </div>
      </header>

      {/* Tabs para Mobile */}
      <nav className="flex lg:hidden bg-[#0a192f] border-b border-white/5 sticky top-0 z-10">
        <ColumnHeader title="Espera" count={ordersWaiting.length} color="[#ff5f00]" active={activeTab === 'waiting'} onClick={() => setActiveTab('waiting')} />
        <ColumnHeader title="Pronto" count={ordersReady.length} color="emerald-500" active={activeTab === 'ready'} onClick={() => setActiveTab('ready')} />
        <ColumnHeader title="Histórico" count={ordersDelivered.length} color="slate-400" active={activeTab === 'delivered'} onClick={() => setActiveTab('delivered')} />
      </nav>

      {/* Grid Responsivo */}
      <div className="flex-1 p-6 lg:px-10 lg:py-0 overflow-hidden">
        {/* Mobile View: Apenas a aba ativa */}
        <div className="lg:hidden h-full overflow-y-auto pb-20 no-scrollbar">
          {activeTab === 'waiting' && <OrderList list={ordersWaiting} type="waiting" />}
          {activeTab === 'ready' && <OrderList list={ordersReady} type="ready" />}
          {activeTab === 'delivered' && <OrderList list={ordersDelivered} type="delivered" />}
        </div>

        {/* Desktop View: 3 Colunas */}
        <div className="hidden lg:flex gap-8 h-[calc(100vh-160px)]">
           <div className="flex-1 flex flex-col bg-[#0f172a] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
              <div className="p-6 bg-white/[0.03] border-b border-white/5 flex justify-between items-center shrink-0">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5f00] italic">Em Espera</h2>
                <span className="bg-[#ff5f00] text-white text-[10px] px-2.5 py-0.5 rounded-lg font-black">{ordersWaiting.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto p-6 custom-scroll">
                <OrderList list={ordersWaiting} type="waiting" />
              </div>
           </div>

           <div className="flex-1 flex flex-col bg-[#0f172a] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
              <div className="p-6 bg-white/[0.03] border-b border-white/5 flex justify-between items-center shrink-0">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500 italic">Pronto</h2>
                <span className="bg-emerald-500 text-white text-[10px] px-2.5 py-0.5 rounded-lg font-black">{ordersReady.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto p-6 custom-scroll">
                <OrderList list={ordersReady} type="ready" />
              </div>
           </div>

           <div className="flex-1 flex flex-col bg-[#0f172a] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl opacity-80">
              <div className="p-6 bg-white/[0.03] border-b border-white/5 flex justify-between items-center shrink-0">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 italic">Entregue</h2>
                <span className="bg-slate-700 text-white text-[10px] px-2.5 py-0.5 rounded-lg font-black">{ordersDelivered.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto p-6 custom-scroll">
                <OrderList list={ordersDelivered} type="delivered" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default KitchenDashboard;
