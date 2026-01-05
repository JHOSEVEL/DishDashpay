
import React, { useState, useEffect } from 'react';
import { Table, TableStatus } from '../types';
import { db } from '../services/db';

interface TableStatementProps {
  table: Table;
  onAddMore: () => void;
}

type ViewState = 'statement' | 'payment_methods' | 'pix_qr' | 'success';

const TableStatement: React.FC<TableStatementProps> = ({ table, onAddMore }) => {
  const [view, setView] = useState<ViewState>('statement');
  const [selectedMethod, setSelectedMethod] = useState<'pix' | 'card' | 'apple' | null>('pix');
  const [isProcessing, setIsProcessing] = useState(false);
  const [tipPercentage, setTipPercentage] = useState<number>(0.10); // Padrão 10%
  const [splitCount, setSplitCount] = useState<number>(1);
  const [isSplitMode, setIsSplitMode] = useState(false);

  const subtotal = table.total_acumulado;
  const serviceFee = subtotal * tipPercentage;
  const finalTotal = subtotal + serviceFee;
  const valuePerPerson = finalTotal / splitCount;

  const handleStartPayment = () => {
    if (selectedMethod === 'pix') {
      setView('pix_qr');
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        db.markAsPaid(table.id_mesa);
        setView('success');
        setIsProcessing(false);
      }, 2000);
    }
  };

  useEffect(() => {
    if (view === 'pix_qr') {
      const timer = setTimeout(() => {
        db.markAsPaid(table.id_mesa);
        setView('success');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [view, table.id_mesa]);

  // Função para gerar o texto do comprovante para compartilhamento
  const generateReceiptText = () => {
    const itemsText = table.lista_pedidos
      .map(item => `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`)
      .join('\n');
    
    const timestamp = new Date().toLocaleDateString('pt-BR') + ' às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    return encodeURIComponent(
      `*DISH DASH - COMPROVANTE DE PAGAMENTO*\n` +
      `----------------------------------\n` +
      `*Mesa:* ${table.id_mesa}\n` +
      `*Data:* ${timestamp}\n` +
      `----------------------------------\n` +
      `*ITENS:*\n${itemsText}\n` +
      `----------------------------------\n` +
      `*Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n` +
      `*Serviço:* R$ ${serviceFee.toFixed(2).replace('.', ',')}\n` +
      `*TOTAL PAGO:* R$ ${finalTotal.toFixed(2).replace('.', ',')}\n` +
      `----------------------------------\n` +
      `Obrigado pela preferência!`
    );
  };

  const shareWhatsApp = () => {
    const phone = "5511999999999"; // Substituir pelo número real do estabelecimento
    window.open(`https://wa.me/${phone}?text=${generateReceiptText()}`, '_blank');
  };

  const shareEmail = () => {
    const subject = encodeURIComponent(`Comprovante DishDash - Mesa ${table.id_mesa}`);
    const body = generateReceiptText();
    window.location.href = `mailto:financeiro@dishdash.com?subject=${subject}&body=${body}`;
  };

  if (view === 'success' || table.status === TableStatus.PAGO) {
    return (
      <div className="min-h-screen bg-white flex flex-col animate-in zoom-in duration-500">
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
          <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-stone-900 mb-2 leading-tight tracking-tighter italic">Confirmado!</h2>
          <p className="text-stone-400 font-medium mb-10 text-sm">Seu pagamento da mesa {table.id_mesa} foi aprovado.</p>
          
          <div className="w-full bg-stone-50 rounded-[3rem] p-8 mb-8 border border-stone-100 text-left">
             <div className="flex justify-between items-center mb-4">
                <span className="text-stone-400 text-[10px] font-black uppercase tracking-widest">Resumo da Transação</span>
                <span className="text-stone-300 text-[10px] font-bold">#TX{Math.floor(Math.random() * 9000) + 1000}</span>
             </div>
             <div className="space-y-1 mb-6">
                <p className="text-sm font-bold text-stone-800">Mesa {table.id_mesa} • DishDash Service</p>
                <p className="text-[10px] text-stone-400 font-medium">{new Date().toLocaleDateString('pt-BR')} • {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
             </div>
             <div className="flex justify-between items-center pt-5 border-t border-stone-200">
                <span className="font-black text-stone-500">Valor Total</span>
                <span className="text-emerald-600 font-black text-2xl italic tracking-tighter text-right">R$ {finalTotal.toFixed(2).replace('.', ',')}</span>
             </div>
          </div>

          <div className="w-full space-y-3">
            <p className="text-[9px] font-black text-stone-300 uppercase tracking-[0.2em] mb-1">Enviar Comprovante</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={shareWhatsApp}
                className="bg-[#25D366] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 active:scale-95 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                WhatsApp
              </button>
              <button 
                onClick={shareEmail}
                className="bg-[#0a192f] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5">
                   <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                E-mail
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-8 bg-stone-50/50 flex flex-col gap-4 items-center">
           <button 
             onClick={() => window.location.reload()}
             className="w-full bg-orange-500 text-white py-5 rounded-full font-black flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"
           >
             Fazer Novo Pedido
           </button>
           <button onClick={() => window.close()} className="text-stone-300 font-bold uppercase text-[9px] tracking-widest">Encerrar Sessão</button>
        </div>
      </div>
    );
  }

  if (view === 'pix_qr') {
    return (
      <div className="min-h-screen bg-white animate-in slide-in-from-right duration-500 flex flex-col">
        <div className="p-6 flex items-center border-b border-stone-50">
          <button onClick={() => setView('payment_methods')} className="p-2 -ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="flex-1 text-center font-bold text-lg mr-6">Pagamento Pix</h3>
        </div>

        <div className="p-8 flex-1 flex flex-col items-center justify-center">
          <div className="bg-orange-50 text-orange-600 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest mb-10 flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></span>
            Aguardando Pagamento
          </div>

          <div className="bg-white p-6 rounded-[3rem] shadow-2xl border border-stone-100 mb-8">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=MOCHAFLOW_PIX_${finalTotal.toFixed(2)}`} 
              alt="QR Code Pix"
              className="w-64 h-64"
            />
          </div>

          <h4 className="text-2xl font-black text-stone-900 mb-2">R$ {finalTotal.toFixed(2)} {splitCount > 1 && <span className="text-stone-300 text-sm font-medium"> (Total)</span>}</h4>
          {splitCount > 1 && <p className="text-orange-500 font-black text-lg mb-4">Seu valor: R$ {valuePerPerson.toFixed(2)}</p>}
          <p className="text-stone-400 text-sm text-center mb-10 px-6 leading-relaxed">Escaneie o QR Code acima com o app do seu banco para finalizar.</p>

          <button className="bg-stone-50 text-stone-800 px-8 py-4 rounded-full font-bold text-sm flex items-center gap-3 border border-stone-200 active:scale-95 transition-all">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6a2 2 0 002-2V7a2 2 0 00-2-2h-6a2 2 0 00-2 2z" /></svg>
             Copiar código Pix
          </button>
        </div>

        <div className="p-8 border-t border-stone-50">
           <div className="flex items-center justify-center gap-3 text-stone-300">
              <div className="w-5 h-5 border-2 border-stone-100 border-t-orange-500 rounded-full animate-spin"></div>
              <span className="text-[10px] font-black uppercase tracking-widest">Sincronizando com o banco...</span>
           </div>
        </div>
      </div>
    );
  }

  if (view === 'payment_methods') {
    return (
      <div className="min-h-screen bg-white animate-in slide-in-from-right duration-500 flex flex-col">
        <div className="p-6 flex items-center border-b border-stone-50">
          <button onClick={() => setView('statement')} className="p-2 -ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h3 className="flex-1 text-center font-bold text-lg mr-6">Pagamento</h3>
        </div>

        <div className="p-8">
           <h2 className="text-4xl font-bold text-stone-900 mb-2">Total a pagar: <span className="text-orange-500">R$ {finalTotal.toFixed(2)}</span></h2>
           {splitCount > 1 && <p className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl text-xs font-bold w-fit mb-4">Sua parte: R$ {valuePerPerson.toFixed(2)}</p>}
           <p className="text-stone-400 mb-10">Resumo do pedido #{table.id_mesa}4921</p>

           <h4 className="font-black text-stone-900 mb-6 uppercase text-sm tracking-widest">Método de pagamento</h4>
           
           <div className="space-y-4 mb-8">
              {[
                { id: 'pix', label: 'Pix', desc: 'Aprovação imediata', badge: '5% OFF' },
                { id: 'card', label: 'Cartão de Crédito', desc: 'Visa terminado em 4242' },
                { id: 'apple', label: 'Apple Pay', desc: 'Pagar com a carteira digital' }
              ].map(method => (
                <button 
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id as any)}
                  className={`w-full p-6 rounded-[2rem] border-2 flex items-center gap-4 transition-all ${selectedMethod === method.id ? 'border-orange-500 bg-orange-50/20' : 'border-stone-100'}`}
                >
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center ${selectedMethod === method.id ? 'bg-orange-100 text-orange-500' : 'bg-stone-50 text-stone-300'}`}>
                    {method.id === 'pix' ? <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg> : 
                     method.id === 'card' ? <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> :
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3m0 18a9.996 9.996 0 009.457-13.35m-1.39 1.407A9.014 9.014 0 0012 5" /></svg>}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                       <span className="font-bold text-stone-800">{method.label}</span>
                       {method.badge && <span className="bg-green-100 text-green-600 text-[8px] px-2 py-0.5 rounded-full font-black">{method.badge}</span>}
                    </div>
                    <p className="text-xs text-stone-400">{method.desc}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id ? 'border-orange-500' : 'border-stone-200'}`}>
                    {selectedMethod === method.id && <div className="w-3 h-3 bg-orange-500 rounded-full"></div>}
                  </div>
                </button>
              ))}
           </div>
        </div>

        <div className="mt-auto p-8 border-t border-stone-50 bg-white shadow-2xl space-y-4">
           <button 
             onClick={handleStartPayment}
             disabled={isProcessing}
             className="w-full bg-orange-500 text-white py-5 rounded-full font-black flex items-center justify-center gap-3 shadow-xl shadow-orange-500/30 active:scale-95 transition-all"
           >
             {isProcessing ? 'Processando...' : `Pagar R$ ${valuePerPerson.toFixed(2)}`}
             {!isProcessing && <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>}
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50/50 p-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onAddMore} className="p-2 -ml-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h3 className="font-bold text-lg">Minha Conta</h3>
      </div>

      <div className="bg-white rounded-[3rem] p-8 shadow-2xl shadow-stone-200/50 mb-10 border border-stone-100 relative overflow-hidden">
        <div className="text-center mb-10">
           <h2 className="text-2xl font-black text-stone-900 mb-1">Mesa {table.id_mesa} • Pedido #4921</h2>
           <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">14 OUT, 2023 - 15:30</p>
        </div>

        <div className="space-y-6 mb-10">
          {table.lista_pedidos.map((item, idx) => (
            <div key={idx} className="flex gap-4 items-center">
               <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
                  <img src={item.image || 'https://picsum.photos/100'} alt="" className="w-full h-full object-cover" />
               </div>
               <div className="flex-1">
                  <div className="flex justify-between items-center">
                     <span className="font-bold text-stone-800">{item.name}</span>
                     <span className="font-black text-stone-900">R$ {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <span className="text-stone-400 text-xs font-bold">x{item.quantity}</span>
               </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-stone-100 space-y-4 mb-10">
           <div className="flex justify-between text-stone-400 font-medium">
              <span>Subtotal</span>
              <span>R$ {subtotal.toFixed(2)}</span>
           </div>
           <div className="flex justify-between text-stone-400 font-medium">
              <span>Serviço ({Math.round(tipPercentage * 100)}%)</span>
              <span>R$ {serviceFee.toFixed(2)}</span>
           </div>
           {splitCount > 1 && (
             <div className="flex justify-between text-orange-500 font-bold bg-orange-50 p-4 rounded-2xl">
                <span>Dividido por {splitCount}</span>
                <span>R$ {valuePerPerson.toFixed(2)} /pessoa</span>
             </div>
           )}
        </div>

        <div className="flex justify-between items-center">
           <span className="font-black text-2xl text-stone-900">Total</span>
           <span className="text-orange-500 font-black text-3xl">R$ {finalTotal.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-8">
         {/* Seção de Gorjeta sem a barra de rolagem visual */}
         <div>
            <div className="flex justify-between items-center mb-4">
               <h4 className="font-black text-sm uppercase tracking-tight text-stone-800">ADICIONAR GORJETA?</h4>
               <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest">100% PARA A EQUIPE</span>
            </div>
            
            <div className="relative">
              <div className="flex gap-3 pb-2 no-scrollbar snap-x">
                 {[
                   { label: 'Não', value: 0 },
                   { label: '5%', value: 0.05 },
                   { label: '10%', value: 0.10 }
                 ].map(tip => (
                   <button 
                    key={tip.label} 
                    onClick={() => setTipPercentage(tip.value)}
                    className={`px-10 py-4 rounded-full text-sm font-black min-w-[110px] border-2 transition-all snap-center ${tipPercentage === tip.value ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/30' : 'bg-white border-stone-100 text-stone-400'}`}
                   >
                     {tip.label}
                   </button>
                 ))}
              </div>
            </div>
         </div>

         {/* Funcionalidade Dividir Conta */}
         <div className="flex flex-col items-center gap-4">
            {!isSplitMode ? (
              <button 
                onClick={() => setIsSplitMode(true)}
                className="w-full flex items-center justify-center gap-3 text-orange-500 font-black uppercase text-xs tracking-[0.2em] transition-all hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                DIVIDIR CONTA
              </button>
            ) : (
              <div className="w-full bg-stone-50 p-6 rounded-[2.5rem] border border-stone-200 animate-in slide-in-from-bottom duration-300">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-black uppercase text-stone-400">Dividir em quantas pessoas?</span>
                  <button onClick={() => {setIsSplitMode(false); setSplitCount(1);}} className="text-stone-300 text-xl">&times;</button>
                </div>
                <div className="flex items-center justify-between gap-6">
                   <button onClick={() => setSplitCount(Math.max(1, splitCount - 1))} className="w-12 h-12 bg-white rounded-full shadow-sm border border-stone-100 flex items-center justify-center font-black text-xl text-stone-400">-</button>
                   <span className="text-4xl font-black text-stone-900 italic">{splitCount}</span>
                   <button onClick={() => setSplitCount(splitCount + 1)} className="w-12 h-12 bg-orange-500 rounded-full shadow-lg shadow-orange-500/20 flex items-center justify-center font-black text-xl text-white">+</button>
                </div>
                <p className="text-center mt-4 text-[10px] text-stone-400 uppercase font-bold tracking-widest">R$ {valuePerPerson.toFixed(2)} por pessoa</p>
              </div>
            )}
         </div>

         <button 
           onClick={() => setView('payment_methods')}
           className="w-full bg-orange-500 text-white py-6 rounded-full font-black flex items-center justify-center gap-3 shadow-2xl shadow-orange-500/20 active:scale-95 transition-all text-lg"
         >
           Pagar
           <span className="text-orange-100 opacity-60 ml-2">R$ {valuePerPerson.toFixed(2)}</span>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
         </button>

         <p className="text-center text-stone-300 text-[9px] uppercase font-bold flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
            Pagamento seguro processado via Stripe
         </p>
      </div>
    </div>
  );
};

export default TableStatement;
