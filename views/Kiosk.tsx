import React, { useState } from 'react';
import { Order, Item, OrderStatus } from '../types';

interface KioskProps {
  order: Order;
  onUpdateItem: (orderId: string, itemId: string, status: 'FOUND' | 'NOT_FOUND') => void;
  onFinishOrder: (orderId: string) => void;
  onExit: () => void;
}

const Kiosk: React.FC<KioskProps> = ({ order, onUpdateItem, onFinishOrder, onExit }) => {
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const pendingItems = order.items.filter(i => i.status === 'PENDING').length;
  const foundItems = order.items.filter(i => i.status === 'FOUND').length;
  const totalItems = order.items.length;
  const progress = (foundItems / totalItems) * 100;

  const handleFinish = () => {
    onFinishOrder(order.id);
    setShowSuccessToast(true);
    setTimeout(() => {
        onExit();
    }, 2000);
  };

  const ItemCard: React.FC<{ item: Item }> = ({ item }) => (
    <div className={`border rounded-xl p-6 relative transition-all ${
        item.status === 'FOUND' ? 'bg-blue-50/40 border-blue-200' : 
        item.status === 'NOT_FOUND' ? 'bg-white border-red-200' :
        'bg-white border-primary shadow-2xl ring-4 ring-primary/5'
    }`}>
        {item.status === 'FOUND' && (
            <div className="absolute top-6 right-6 flex items-center gap-2 text-primary font-bold">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
                <span className="text-sm">Localizado</span>
            </div>
        )}
         {item.status === 'NOT_FOUND' && (
            <div className="absolute top-6 right-6 flex items-center gap-2 text-red-500 font-bold">
                <span className="material-symbols-outlined text-3xl">block</span>
                <span className="text-sm">Não Localizado</span>
            </div>
        )}

      <div className="flex gap-8">
        <div className="size-28 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 shadow-sm overflow-hidden flex-shrink-0">
          <span className="material-symbols-outlined text-5xl text-gray-400">image</span>
        </div>
        <div className="flex-1">
          <div className="flex flex-col mb-4">
            <h3 className="text-xl font-bold">{item.name}</h3>
            <span className="text-gray-500 text-sm font-mono">SKU: {item.sku}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Localização</p>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                <span className="font-bold text-gray-800">{item.location}</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Quantidade</p>
              <span className="text-lg font-black text-primary">{item.quantity} un.</span>
            </div>
          </div>
        </div>
      </div>
      
      {item.status === 'PENDING' && (
        <div className="grid grid-cols-2 gap-6 mt-6">
            <button onClick={() => onUpdateItem(order.id, item.id, 'FOUND')} className="flex items-center justify-center gap-3 bg-[#02629f] hover:bg-[#014d7d] text-white h-16 rounded-xl font-black text-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95">
                <span className="material-symbols-outlined text-3xl">check_circle</span> LOCALIZADO
            </button>
            <button onClick={() => onUpdateItem(order.id, item.id, 'NOT_FOUND')} className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white h-16 rounded-xl font-black text-xl shadow-lg shadow-red-900/20 transition-all active:scale-95">
                <span className="material-symbols-outlined text-3xl">block</span> NÃO LOCALIZADO
            </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-background-light font-display min-h-screen flex flex-col absolute inset-0 z-50">
        {showSuccessToast && (
            <div className="fixed top-24 right-8 z-[70] flex items-center gap-4 bg-green-50 border border-green-500 text-green-700 px-6 py-4 rounded-xl shadow-2xl animate-in slide-in-from-top-4">
                <span className="material-symbols-outlined text-green-600">check_circle</span>
                <div className="flex flex-col">
                    <p className="font-bold">Pedido concluído com sucesso!</p>
                </div>
            </div>
        )}

      <header className="flex items-center justify-between border-b border-[#e6f4f4] bg-white px-10 py-3 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
            </div>
            <div className="flex flex-col">
                <h2 className="text-lg font-bold leading-tight">SFSP - Modo Quiosque</h2>
                <div className="flex gap-3 text-xs font-semibold text-gray-500">
                    <span>Pedido #{order.id}</span>
                    <span>|</span>
                    <span>Cliente: {order.customerName}</span>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <button onClick={onExit} className="flex items-center justify-center rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold">Sair</button>
        </div>
      </header>

      <main className="flex-1 p-8 overflow-y-auto pb-32">
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                 <div className="flex gap-6 justify-between items-end mb-2">
                    <p className="text-base font-bold">Progresso da Separação</p>
                    <p className="text-primary text-sm font-bold uppercase">{foundItems} de {totalItems} itens localizados</p>
                </div>
                <div className="w-full h-4 rounded-full bg-gray-200 overflow-hidden">
                    <div className="h-full bg-[#02629f] transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            {order.items.map(item => (
                <ItemCard key={item.id} item={item} />
            ))}
        </div>
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 p-6 flex justify-between items-center z-50">
          <div className="flex flex-col">
             <span className="text-sm font-bold text-gray-500 uppercase tracking-tighter">Status Geral</span>
             {pendingItems > 0 ? (
                 <div className="flex items-center gap-2 text-red-600 font-black text-lg">
                    <span className="material-symbols-outlined">pending_actions</span>
                    <span>{pendingItems} ITEM PENDENTE</span>
                 </div>
             ) : (
                <div className="flex items-center gap-2 text-green-600 font-black text-lg">
                    <span className="material-symbols-outlined">check_circle</span>
                    <span>PRONTO PARA FINALIZAR</span>
                 </div>
             )}
          </div>
          
          <button 
            disabled={pendingItems > 0}
            onClick={handleFinish}
            className={`h-16 px-12 rounded-xl font-black text-xl flex items-center gap-3 transition-all ${pendingItems > 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#02629f] text-white hover:bg-[#014d7d] shadow-xl'}`}
          >
            <span className="material-symbols-outlined text-3xl">verified</span>
            FINALIZAR PEDIDO
          </button>
      </div>
    </div>
  );
};

export default Kiosk;