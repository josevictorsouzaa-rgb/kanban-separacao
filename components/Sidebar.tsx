import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onChangeView: (view: View) => void;
  onLogout: () => void;
  isAdmin?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, onLogout, isAdmin }) => {
  const NavItem = ({ view, icon, label }: { view: View; icon: string; label: string }) => {
    const isActive = currentView === view;
    return (
      <div 
        onClick={() => onChangeView(view)}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
          isActive 
            ? 'bg-primary/10 text-primary font-semibold' 
            : 'text-slate-500 hover:bg-slate-100'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]">{icon}</span>
        <span className="text-sm">{label}</span>
      </div>
    );
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col h-screen shrink-0 sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-2xl">settings_input_component</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-slate-900 text-base font-bold leading-none">SFSP Controle</h1>
          <p className="text-primary text-[10px] font-bold uppercase tracking-wider mt-1">Peças Profissional</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-3 mt-2">Menu</p>
        <NavItem view={View.DASHBOARD} icon="dashboard" label="Painel de Vendas" />
        <NavItem view={View.KANBAN} icon="view_kanban" label="Kanban Operacional" />
        <NavItem view={View.KIOSK} icon="touch_app" label="Modo Quiosque" />
        
        {isAdmin && (
            <>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-3 mt-6">Administração</p>
                <NavItem view={View.ADMIN} icon="analytics" label="Analytics & Equipe" />
            </>
        )}

        <div className="mt-6 border-t border-slate-100 pt-4">
             <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer">
                <span className="material-symbols-outlined">settings</span>
                <span className="text-sm">Configurações</span>
            </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
            <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBgyvLd51j14TxeiGeAazxTxsQwFsHwh-7n13oWEkHY-vMvEA327DnosN7Deq4GnkZrkUILnRfaUezc-ucIelQKzqdIoUnngNfUKuFTojloL3uOsAybilyDcOCa9fAhJkfT5IgjFG0LPG7_s_9OCYF1WC2QX3zo3cvl3bOng2D3U_LiyOmMwmD_WPUf9EYDmqjXRJUji1CHYAGeF9Kr9vCr35l9NqetQEniIAER_9sClIXrwkZSzeloz2L-8vNwKvhooLFxzGfewQg')" }}></div>
            <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold truncate">Alex Morgan</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">Vendedor Sênior</span>
            </div>
            </div>
            <button onClick={onLogout} className="text-slate-400 hover:text-red-500 p-2">
                <span className="material-symbols-outlined text-lg">logout</span>
            </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;