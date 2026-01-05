
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useParams, useNavigate, useLocation } from 'react-router-dom';
import { db } from './services/db';
import { Table, TableStatus, OrderItem } from './types';
import Menu from './components/Menu';
import TableStatement from './components/TableStatement';
import AdminDashboard from './components/AdminDashboard';
import KitchenDashboard from './components/KitchenDashboard';
import TableSelection from './components/TableSelection';
import BusinessRegistration from './components/BusinessRegistration';
import Login from './components/Login';
import CreateMenu from './components/CreateMenu';
import LandingPage from './components/LandingPage';
import Logo from './components/Logo';

// Componente de Confirmação de Pedido baseado na imagem fornecida
const OrderConfirmation: React.FC<{ table: Table; onAddMore: () => void; onSeeAccount: () => void }> = ({ table, onAddMore, onSeeAccount }) => {
  const navigate = useNavigate();
  const subtotal = table.lista_pedidos.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in fade-in duration-500 max-w-md mx-auto relative">
      {/* Header */}
      <header className="px-6 py-8 flex items-center justify-between">
        <button onClick={onAddMore} className="p-2 -ml-2 text-stone-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-stone-900">Confirmação</h2>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-40 no-scrollbar">
        {/* Ícone de Sucesso */}
        <div className="flex justify-center mt-4 mb-10">
          <div className="w-24 h-24 bg-[#ff5f00] rounded-full flex items-center justify-center shadow-xl shadow-orange-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-stone-900 mb-4 tracking-tight">Pedido Recebido!</h1>
          <p className="text-stone-400 text-sm leading-relaxed px-4">
            A cozinha já começou a preparar seu café. Estamos entregando na <span className="text-[#ff5f00] font-black">Mesa {table.id_mesa}</span>.
          </p>
        </div>

        {/* Card de Tempo Estimado */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-stone-100 mb-8 relative">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-[10px] font-black uppercase text-stone-300 tracking-widest mb-1">Tempo Estimado</p>
              <h3 className="text-4xl font-black text-[#ff5f00] tracking-tighter">10 - 15 min</h3>
            </div>
            <div className="text-[#ff5f00]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15,3H9V1H15V3M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,5.97C16.07,4.74 14.12,4 12,4C7.03,4 3,8.03 3,13C3,17.97 7.03,22 12,22C16.97,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M12,20C8.13,20 5,16.87 5,13C5,9.13 8.13,6 12,6C15.87,6 19,9.13 19,13C19,16.87 15.87,20 12,20M13,13V8H11V14H17V12H13V13Z" />
              </svg>
            </div>
          </div>
          <div className="w-full h-1.5 bg-stone-50 rounded-full mt-6 overflow-hidden">
            <div className="w-1/3 h-full bg-[#ff5f00] rounded-full"></div>
          </div>
        </div>

        {/* Resumo do Pedido */}
        <div className="bg-white rounded-[2.5rem] border border-stone-50 overflow-hidden shadow-sm">
          <div className="px-8 py-6 flex justify-between items-center border-b border-stone-50">
            <h4 className="font-bold text-stone-900 text-lg">Resumo do Pedido</h4>
            <span className="bg-stone-50 text-stone-400 text-[10px] px-3 py-1 rounded-lg font-bold">#124</span>
          </div>
          <div className="p-8 space-y-6">
            {table.lista_pedidos.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <img src={item.image || 'https://picsum.photos/100'} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-bold text-stone-900">{item.name}</h5>
                      <p className="text-[10px] text-stone-300 font-medium">+ Padrão Dash</p>
                      <span className="text-stone-400 text-[10px] font-bold">{item.quantity}x</span>
                    </div>
                    <span className="font-bold text-stone-900">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-stone-50/50 px-8 py-4 flex justify-between items-center">
             <span className="text-stone-300 font-bold text-sm">Total</span>
             <span className="text-stone-900 font-black text-xl tracking-tight">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>
      </main>

      {/* Footer com Botões */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/80 backdrop-blur-xl flex flex-col gap-4 max-w-md mx-auto">
        <button 
          onClick={onSeeAccount}
          className="w-full bg-[#ff5f00] text-white py-6 rounded-full font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-orange-500/30 active:scale-95 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
          Ver Minha Conta
        </button>
        <button 
          onClick={onAddMore}
          className="text-[#ff5f00] font-black text-sm uppercase tracking-widest text-center"
        >
          Pedir mais itens
        </button>
      </div>
    </div>
  );
};

// CustomerView component handles the specific view for a customer at a table
const CustomerView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const forcePaymentView = searchParams.get('view') === 'pay';
  
  const [table, setTable] = useState<Table | undefined>(id ? db.getTable(id) : undefined);
  const [viewState, setViewState] = useState<'welcome' | 'browsing' | 'preparing' | 'payment'>(forcePaymentView ? 'payment' : 'welcome');

  useEffect(() => {
    if (!id) return;
    
    // Persistência da mesa atual para o atalho de pagamento no rodapé da seleção
    localStorage.setItem('dash_current_table', id);

    return db.subscribe((tables) => {
      const currentTable = tables[id];
      setTable(currentTable);
      
      if (currentTable.status === TableStatus.EM_PREPARO && viewState === 'welcome') {
        setViewState('preparing');
      }
    });
  }, [id, viewState]);

  if (!id || !table) return <div className="p-10 text-center font-bold">Mesa não encontrada.</div>;

  const handleSendOrder = (items: OrderItem[]) => {
    db.addOrder(id, items);
    setViewState('preparing');
  };

  const startOrdering = () => setViewState('browsing');

  if (viewState === 'welcome' && table.status === TableStatus.DISPONIVEL && !forcePaymentView) {
    return (
      <div className="min-h-screen max-w-md mx-auto bg-[#f8fafc] flex flex-col items-center p-8 animate-in fade-in duration-700">
        <header className="w-full flex justify-between items-center mb-10">
           <button onClick={() => navigate('/selection')} className="flex items-center gap-1 bg-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-[#ff5f00] transition-colors shadow-sm border border-slate-100">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
             </svg>
             Início
           </button>
           <Logo size="sm" />
           <div className="w-10"></div>
        </header>

        <div className="relative w-full aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl mb-12 border-4 border-white">
           <div className="absolute top-6 right-6 bg-[#0a192f]/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
             <div className="w-2 h-2 bg-[#ff5f00] rounded-full animate-ping"></div>
             <span className="text-white text-[10px] font-black uppercase tracking-widest">Ultra-Fast</span>
           </div>
           <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="DishDash speed" />
        </div>

        <h1 className="text-4xl font-black text-[#0a192f] text-center mb-4 leading-tight italic tracking-tighter">O sabor na<br/><span className="text-[#ff5f00]">velocidade Dash.</span></h1>
        <p className="text-slate-400 text-center font-medium mb-12 max-w-[250px]">Pedido pronto em minutos. Sua mesa está pronta para você.</p>

        <div className="w-full bg-[#0a192f] rounded-[3rem] p-8 shadow-2xl mb-10 flex flex-col items-center relative overflow-hidden">
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full"></div>
           <span className="relative bg-white/10 text-[#ff5f00] px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
              Conexão Instantânea
           </span>
           <h2 className="relative text-6xl font-logo text-white italic mb-2 tracking-tighter">Mesa {table.id_mesa}</h2>
           <p className="relative text-white/30 text-[10px] font-black uppercase tracking-[0.3em]">Status: Disponível</p>
        </div>

        <button 
          onClick={startOrdering}
          className="w-full bg-[#ff5f00] text-white py-6 rounded-[2.5rem] font-black flex items-center justify-center gap-4 shadow-2xl shadow-orange-500/30 active:scale-95 transition-all text-xl mb-8"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-white fill-none stroke-current" strokeWidth="3">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Abrir Cardápio
        </button>

        <button className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
           Chamar Suporte
        </button>
      </div>
    );
  }

  if ((viewState === 'preparing' || table.status === TableStatus.EM_PREPARO) && viewState !== 'payment') {
    return (
      <OrderConfirmation 
        table={table} 
        onAddMore={() => setViewState('browsing')} 
        onSeeAccount={() => setViewState('payment')} 
      />
    );
  }

  const showStatement = forcePaymentView || viewState === 'payment' || table.status === TableStatus.OCUPADA || table.status === TableStatus.PAGAMENTO_PENDENTE || table.status === TableStatus.PAGO;

  return (
    <div className="min-h-screen max-w-md mx-auto bg-white flex flex-col relative overflow-hidden">
      <header className="px-6 py-6 flex items-center justify-between border-b border-slate-50 bg-white sticky top-0 z-[50]">
        <button onClick={() => navigate('/selection')} className="p-2 text-stone-300 hover:text-[#ff5f00] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <Logo size="sm" />
        <div className="flex items-center gap-3">
          {viewState === 'browsing' && table.total_acumulado > 0 && (
            <button 
              onClick={() => setViewState('payment')}
              className="text-[#ff5f00] text-[9px] font-black uppercase tracking-widest border-2 border-[#ff5f00] px-3 py-1.5 rounded-xl hover:bg-[#ff5f00] hover:text-white transition-all active:scale-95"
            >
              Pagar Conta
            </button>
          )}
          <div className="bg-[#ff5f00] text-white px-3 py-1 rounded-lg font-logo italic text-xs">#{table.id_mesa}</div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto custom-scroll bg-slate-50/30">
        {showStatement ? (
          <TableStatement 
            table={table} 
            onAddMore={() => {
                if (forcePaymentView) navigate(`/mesa/${id}`);
                setViewState('browsing');
            }}
          />
        ) : (
          <Menu onSendOrder={handleSendOrder} />
        )}
      </main>
    </div>
  );
};

// Main App component with HashRouter to handle routes for customer and admin
const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/selection" element={<TableSelection />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/cozinha" element={<KitchenDashboard />} />
        <Route path="/register" element={<BusinessRegistration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-menu" element={<CreateMenu />} />
        <Route path="/mesa/:id" element={<CustomerView />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
