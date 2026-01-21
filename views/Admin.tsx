import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_DATA } from '../constants';

const Admin = () => {
  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto bg-background-light">
      <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between shrink-0">
        <h2 className="text-lg font-bold tracking-tight">Painel Administrativo e KPIs</h2>
        <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
        </div>
      </header>

      <div className="p-8 flex flex-col gap-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                    <div className="size-12 rounded-2xl bg-blue-50 text-primary flex items-center justify-center"><span className="material-symbols-outlined">timer</span></div>
                    <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg">-12.4%</span>
                </div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">SLA Médio de Separação</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <p className="text-3xl font-black text-slate-900">14m 22s</p>
                    <p className="text-xs text-slate-400 font-medium">vs 16m 10s</p>
                </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                    <div className="size-12 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center"><span className="material-symbols-outlined">rocket_launch</span></div>
                    <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg">+8.2%</span>
                </div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Produtividade (itens/h)</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <p className="text-3xl font-black text-slate-900">142</p>
                </div>
            </div>
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                    <div className="size-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center"><span className="material-symbols-outlined">inventory</span></div>
                    <span className="text-[10px] font-black text-rose-500 bg-rose-50 px-2 py-1 rounded-lg">+2.1%</span>
                </div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Taxa de Ruptura</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <p className="text-3xl font-black text-slate-900">3.1%</p>
                    <p className="text-xs text-slate-400 font-medium">Meta: &lt; 2.5%</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h3 className="font-bold text-xl text-slate-900">Analytics de Produtividade</h3>
                        <p className="text-sm text-slate-500">Comparativo Hoje vs Ontem</p>
                    </div>
                </div>
                <div className="flex-1 min-h-[300px] w-full mt-auto">
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={CHART_DATA}>
                            <defs>
                                <linearGradient id="colorToday" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#02629f" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#02629f" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                            <Tooltip />
                            <Area type="monotone" dataKey="today" stroke="#02629f" strokeWidth={3} fillOpacity={1} fill="url(#colorToday)" />
                            <Area type="monotone" dataKey="yesterday" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                 <h3 className="font-bold text-xl mb-6">Atividade Recente</h3>
                 <div className="flex flex-col gap-6 relative">
                     <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-slate-100"></div>
                     
                     <div className="flex gap-4 relative z-10">
                        <div className="size-10 rounded-full bg-slate-50 flex-shrink-0 flex items-center justify-center border-4 border-white">
                             <span className="material-symbols-outlined text-primary text-lg">move_item</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-sm font-bold">Roberto Silva <span className="text-slate-500 font-medium">moveu</span> Kit Embreagem</p>
                            <p className="text-[10px] text-slate-400 font-medium">Há 2 minutos</p>
                        </div>
                     </div>
                      <div className="flex gap-4 relative z-10">
                        <div className="size-10 rounded-full bg-slate-50 flex-shrink-0 flex items-center justify-center border-4 border-white">
                             <span className="material-symbols-outlined text-orange-500 text-lg">warning</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-sm font-bold">Julia Mendez <span className="text-slate-500 font-medium">reportou</span> Ruptura</p>
                            <p className="text-[10px] text-slate-400 font-medium">Há 14 minutos</p>
                        </div>
                     </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;