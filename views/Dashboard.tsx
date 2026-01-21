import React, { useState } from 'react';
import { Order, OrderStatus, DeliveryType } from '../types';

interface DashboardProps {
  orders: Order[];
  onCreateOrder: (order: Partial<Order>) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ orders, onCreateOrder }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSku, setNewSku] = useState('BSH-9921');
  const [newCustomer, setNewCustomer] = useState('');
  const [newBrand, setNewBrand] = useState('');
  
  const handleCreate = () => {
    onCreateOrder({
      customerName: newCustomer || 'Cliente Balcão',
      skuDisplay: newSku,
      brand: newBrand || 'Genérico',
      type: DeliveryType.PICKUP,
      items: [{ id: Date.now().toString(), name: 'Peça Avulsa', sku: newSku, quantity: 1, location: 'Balcão', stock: 1, status: 'PENDING' }]
    });
    setIsModalOpen(false);
    setNewCustomer('');
    setNewBrand('');
  };

  const activeOrders = orders.filter(o => o.status !== OrderStatus.DONE).length;
  const doneOrders = orders.filter(o => o.status === OrderStatus.DONE).length;
  const issueOrders = orders.filter(o => o.status === OrderStatus.ISSUE).length;

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden bg-background-light">
       <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between shrink-0">
        <h2 className="text-xl font-bold text-slate-800">Painel de Demandas</h2>
        <div className="flex items-center gap-4">
            <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                <input className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Buscar SKU, Cliente..." type="text"/>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95">
                <span className="material-symbols-outlined">add</span>
                <span>Criar Demanda</span>
            </button>
        </div>
       </header>

       <div className="flex-1 overflow-y-auto p-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-1">
                    <span className="text-slate-500 text-sm font-medium">Demandas Ativas</span>
                    <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold">{activeOrders}</span>
                        <span className="text-primary text-sm font-bold bg-primary/5 px-2 py-0.5 rounded flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">trending_up</span> 2%
                        </span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-1">
                    <span className="text-slate-500 text-sm font-medium">Concluídas Hoje</span>
                    <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold">{doneOrders}</span>
                         <span className="text-primary text-sm font-bold bg-primary/5 px-2 py-0.5 rounded flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">trending_up</span> 12%
                        </span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-red-200 shadow-sm flex flex-col gap-1">
                    <span className="text-slate-500 text-sm font-medium">Itens com Problema</span>
                    <div className="flex items-end justify-between">
                        <span className="text-3xl font-bold text-red-600">{issueOrders}</span>
                        <span className="text-red-600 text-sm font-bold bg-red-50 px-2 py-0.5 rounded flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">priority_high</span> Ação Necessária
                        </span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800">Todas as Demandas</h3>
                    <div className="flex items-center gap-2">
                         <button className="text-xs font-bold text-slate-500 px-3 py-1 hover:bg-slate-100 rounded">Filtrar</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
                            <tr>
                                <th className="px-6 py-4">SKU</th>
                                <th className="px-6 py-4">Marca</th>
                                <th className="px-6 py-4">Cliente</th>
                                <th className="px-6 py-4">Tipo</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm text-primary font-bold">{order.skuDisplay}</td>
                                    <td className="px-6 py-4 text-sm font-medium">{order.brand}</td>
                                    <td className="px-6 py-4 text-sm">{order.customerName}</td>
                                    <td className="px-6 py-4">
                                        <span className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-full w-fit ${order.type === DeliveryType.DELIVERY ? 'text-primary bg-primary/10' : 'text-slate-600 bg-slate-100'}`}>
                                            <span className="material-symbols-outlined text-xs">{order.type === DeliveryType.DELIVERY ? 'local_shipping' : 'store'}</span>
                                            {order.type === DeliveryType.DELIVERY ? 'Entrega' : 'Retirada'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                         <span className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-full w-fit 
                                            ${order.status === OrderStatus.BACKLOG ? 'text-slate-500 bg-slate-100' : ''}
                                            ${order.status === OrderStatus.PICKING ? 'text-orange-600 bg-orange-50' : ''}
                                            ${order.status === OrderStatus.DONE ? 'text-green-600 bg-green-50' : ''}
                                            ${order.status === OrderStatus.ISSUE ? 'text-red-600 bg-red-50' : ''}
                                         `}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
       </div>

       {/* Modal */}
       {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-xl rounded-xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-xl font-bold">post_add</span>
                        </div>
                        <h2 className="text-lg font-bold">Nova Entrada de Demanda</h2>
                    </div>
                    <button onClick={() => setIsModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
                
                <div className="p-6 space-y-6">
                    <div className="flex p-1 bg-slate-100 rounded-lg w-full gap-1">
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold bg-white shadow-sm rounded-md text-slate-900 border border-transparent">
                            <span className="material-symbols-outlined text-lg">package_2</span>
                            Separação de Venda
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold text-yellow-700 bg-yellow-50 rounded-md border-2 border-yellow-500/20">
                            <span className="material-symbols-outlined text-lg">search_check</span>
                            Verificação
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5 relative">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">SKU da Peça</label>
                            <div className="relative">
                                <input value={newSku} onChange={(e) => setNewSku(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary text-sm pr-10 p-2 border outline-none" placeholder="Ex: BSH-9921" type="text"/>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-primary text-lg">check_circle</span>
                            </div>
                        </div>
                         <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Marca</label>
                            <input value={newBrand} onChange={(e) => setNewBrand(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary text-sm p-2 border outline-none" placeholder="Ex: Bosch" type="text"/>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nome do Cliente</label>
                        <input value={newCustomer} onChange={(e) => setNewCustomer(e.target.value)} className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary text-sm p-2 border outline-none" placeholder="Digite o nome do cliente" type="text"/>
                    </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3">
                    <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Cancelar</button>
                    <button onClick={handleCreate} className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/30 transition-all active:scale-95 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                        Criar Demanda
                    </button>
                </div>
            </div>
        </div>
       )}
    </div>
  );
};

export default Dashboard;