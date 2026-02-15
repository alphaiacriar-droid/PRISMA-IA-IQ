// Login.tsx
import React, { useState } from 'react';

const Login: React.FC<{ onLogin: (config: any) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.status === 'success') {
        onLogin({ email, entryValue: 5, stopWin: 50, stopLoss: 20 });
      } else { alert("Falha na autenticação IQ Option."); }
    } catch (err) { alert("O Servidor Python (api_bot.py) não está ativo."); } 
    finally { setLoading(false); }
  };

  return (
    <div className="h-screen bg-[#090014] flex items-center justify-center p-4 font-sans">
      <form onSubmit={handleLogin} className="bg-[#130424] p-12 rounded-[50px] border border-purple-900/30 w-full max-w-md shadow-[0_0_100px_rgba(88,28,135,0.15)] relative overflow-hidden">
        
        {/* Logo e Título */}
        <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl rotate-12">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="-rotate-12">
                    <path d="M12 4L3 20H21L12 4Z" fill="white" stroke="white" strokeWidth="1" strokeLinejoin="round"/>
                </svg>
            </div>
            <h2 className="text-4xl font-black italic tracking-tighter mb-2">
                <span className="text-white">PRISMA</span>
                <span className="text-purple-500"> IA</span>
            </h2>
            <p className="text-purple-700 text-[10px] font-bold uppercase tracking-[0.2em]">Advanced Intelligence System</p>
        </div>

        <div className="space-y-4">
            <input 
                type="email" 
                placeholder="E-mail da Corretora" 
                className="w-full bg-[#090014] border border-purple-900/40 p-4 rounded-2xl text-white outline-none focus:border-purple-500 transition-all placeholder-purple-900 font-bold text-sm" 
                onChange={e => setEmail(e.target.value)} 
                required 
            />
            <input 
                type="password" 
                placeholder="Senha de Acesso" 
                className="w-full bg-[#090014] border border-purple-900/40 p-4 rounded-2xl text-white outline-none focus:border-purple-500 transition-all placeholder-purple-900 font-bold text-sm" 
                onChange={e => setPassword(e.target.value)} 
                required 
            />
            <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 py-4 rounded-2xl font-black text-white shadow-xl shadow-purple-900/20 hover:brightness-110 active:scale-95 transition-all mt-4">
              {loading ? "SINCRONIZANDO..." : "CONECTAR AO SISTEMA"}
            </button>
        </div>

        <div className="mt-10 text-center">
            <p className="text-[9px] text-purple-900 font-bold uppercase tracking-widest">Versão Enterprise 2026</p>
        </div>
      </form>
    </div>
  );
};

export default Login;