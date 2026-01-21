import React from 'react';
import { Order, OrderStatus } from '../types';

interface KanbanProps {
  orders: Order[];
  onMoveStatus: (orderId: string, status: OrderStatus) => void;
  onOpenKiosk: (order: Order) => void;
}

const Kanban: React.FC<KanbanProps> = ({ orders, onMoveStatus, onOpenKiosk }) => {
  const getOrdersByStatus = (status: OrderStatus) => orders.filter(o => o.status === status);

  const Column = ({ title, status, color, count, children }: any) => (
    <div className={`kanban-column flex flex-col h-full rounded-2xl ${color} p-3 min-w-[340px] max-w-[400px]`}>
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-xs text-slate-600 uppercase tracking-wider">{title}</h3>
          <span className="bg-white/50 text-slate-700 text-[10px] px-2 py-0.5 rounded-full font-bold">{count}</span>
        </div>
        <span className="material-symbols-outlined text-slate-400 cursor-pointer text-xl">more_vert</span>
      </div>
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto custom-scrollbar pr-1">
        {children}
      </div>
    </div>
  );

  const Card: React.FC<{ order: Order }> = ({ order }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-orange-500 text-lg">error</span>
          <span className="text-xs font-bold text-slate-400">#{order.id}</span>
        </div>
        <span className="bg-blue-50 text-primary text-[9px] uppercase font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
          {order.type}
        </span>
      </div>
      <h4 className="text-sm font-bold text-slate-900 mb-1">{order.items[0]?.name || 'Diversos'}</h4>
      <p className="text-xs text-slate-500 mb-3">{order.customerName} • SKU: {order.skuDisplay}</p>
      
      {order.status === OrderStatus.PICKING && (
         <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Itens Coletados</span>
                <span className="text-[10px] font-bold text-primary">{order.items.filter(i => i.status !== 'PENDING').length} / {order.items.length}</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${(order.items.filter(i => i.status !== 'PENDING').length / order.items.length) * 100}%` }}></div>
            </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase text-slate-400 font-bold">SLA Limite</span>
          <span className="text-[11px] font-bold text-red-500">{order.slaLimit}</span>
        </div>
        
        {order.status === OrderStatus.BACKLOG && (
            <button onClick={() => onMoveStatus(order.id, OrderStatus.PICKING)} className="bg-primary/10 text-primary text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-primary hover:text-white transition-colors">ASSUMIR</button>
        )}
        {order.status === OrderStatus.PICKING && (
             <button onClick={() => onOpenKiosk(order)} className="bg-primary text-white text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-primary-dark transition-colors flex items-center gap-1">
                ABRIR QUIOSQUE <span className="material-symbols-outlined text-[14px]">open_in_new</span>
             </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col bg-background-light overflow-hidden h-screen">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
         <h2 className="text-lg font-bold">Quadro de Separação</h2>
         <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all">
                <span className="material-symbols-outlined text-xl">add</span>
                Novo Pedido
            </button>
         </div>
      </header>
      
      <div className="flex-1 flex gap-6 px-6 py-6 overflow-x-auto custom-scrollbar">
        <Column title="Aguardando (Backlog)" status={OrderStatus.BACKLOG} color="bg-slate-200/40" count={getOrdersByStatus(OrderStatus.BACKLOG).length}>
            {getOrdersByStatus(OrderStatus.BACKLOG).map(o => <Card key={o.id} order={o} />)}
        </Column>

        <Column title="Em Separação" status={OrderStatus.PICKING} color="bg-blue-50 border border-primary/10" count={getOrdersByStatus(OrderStatus.PICKING).length}>
             {getOrdersByStatus(OrderStatus.PICKING).map(o => <Card key={o.id} order={o} />)}
        </Column>

        <Column title="Concluído" status={OrderStatus.DONE} color="bg-slate-200/40" count={getOrdersByStatus(OrderStatus.DONE).length}>
             {getOrdersByStatus(OrderStatus.DONE).map(o => <Card key={o.id} order={o} />)}
        </Column>

        <Column title="Problema" status={OrderStatus.ISSUE} color="bg-red-50 border border-red-100" count={getOrdersByStatus(OrderStatus.ISSUE).length}>
             {getOrdersByStatus(OrderStatus.ISSUE).map(o => <Card key={o.id} order={o} />)}
        </Column>
      </div>
    </div>
  );
};

export default Kanban;