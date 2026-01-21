import React, { useState, useEffect } from 'react';
import { MOCK_USER } from '../constants';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [id, setId] = useState('');
  const [showUser, setShowUser] = useState(false);

  useEffect(() => {
    // Simulate user lookup
    if (id.length >= 4) {
      setShowUser(true);
    } else {
      setShowUser(false);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-[400px] space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white border border-slate-200 rounded-2xl shadow-sm mb-6">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center">
              <svg className="size-6 text-white" fill="currentColor" viewBox="0 0 48 48">
                <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V44Z" fillRule="evenodd" opacity="0.2"></path>
                <path clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fillRule="evenodd"></path>
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">SFSP</h1>
          <p className="text-sm text-slate-500 mt-1">Sistema de Controle de Separação de Peças</p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2 relative">
              <label className="block text-sm font-semibold text-slate-700" htmlFor="login-id">ID de Login</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">person</span>
                </span>
                <input 
                  id="login-id"
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder="Digite seu ID (ex: 1234)" 
                  required 
                />
              </div>

              {/* Dynamic User Card */}
              <div className={`flex items-center gap-4 p-4 mt-4 bg-slate-50 border border-slate-200 rounded-xl transition-all duration-300 overflow-hidden ${showUser ? 'opacity-100 max-h-24' : 'opacity-0 max-h-0 py-0 border-0'}`}>
                <div className="relative">
                  <div className="size-12 rounded-full bg-primary/10 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                    <img src={MOCK_USER.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 size-4 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Usuário Identificado</p>
                  <p className="text-sm font-bold text-slate-800 truncate">{MOCK_USER.name}</p>
                  <p className="text-[11px] text-slate-500 font-medium">{MOCK_USER.role}</p>
                </div>
                <div className="text-primary">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700" htmlFor="password">Senha</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </span>
                <input 
                    id="password"
                    type="password"
                    defaultValue="password"
                    className="block w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                    placeholder="••••••••" 
                    required 
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-all transform active:scale-[0.98] shadow-md shadow-primary/10">
              Entrar no Sistema
            </button>
          </form>
        </div>

        <footer className="mt-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-slate-500">
            <button className="hover:text-primary flex items-center gap-1 transition-colors">
              <span className="material-symbols-outlined text-[18px]">support_agent</span>
              Suporte Técnico
            </button>
            <span className="text-slate-300">|</span>
            <button className="hover:text-primary flex items-center gap-1 transition-colors">
              <span className="material-symbols-outlined text-[18px]">help_outline</span>
              Ajuda
            </button>
          </div>
          <div className="pt-4 border-t border-slate-200">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">SFSP v3.1.0 • Logística Automotiva</p>
            <p className="text-[9px] text-slate-400 mt-1">© 2024 Todos os direitos reservados</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Login;