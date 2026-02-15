// Dashboard.tsx - VERSÃO PRISMA IA V4 (SINCRONISMO DE VELA)
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BotConfig, LogEntry, Candle, ASSETS_BY_CATEGORY } from '../types';
import ConsoleLog from './ConsoleLog';
import LiveChart from './LiveChart';

interface Props { config: BotConfig; onLogout: () => void; }

const Dashboard: React.FC<Props> = ({ config, onLogout }) => {
  const [balance, setBalance] = useState(0);
  const [candles, setCandles] = useState<Candle[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [activeAsset, setActiveAsset] = useState('EURUSD-OTC');
  
  // Controle de Sincronismo
  const lastProcessedTime = useRef<number>(0); 
  const isExecuting = useRef<boolean>(false);

  const addLog = useCallback((msg: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [{ id: Math.random().toString(), timestamp: Date.now(), message: msg, type }, ...prev].slice(0, 50));
  }, []);

  // ANALISAR REVERSÃO POR PAVIO (Apenas velas fechadas)
  const analyzeReversal = (candle: Candle) => {
    const body = Math.abs(candle.close - candle.open);
    const upperWick = candle.high - Math.max(candle.close, candle.open);
    const lowerWick = Math.min(candle.close, candle.open) - candle.low;

    // Se o pavio for pelo menos 1.5x maior que o corpo, é uma reversão forte
    if (lowerWick > body * 1.5) return { type: 'CALL', pattern: 'PAVIO DE REVERSÃO (ALTA)' };
    if (upperWick > body * 1.5) return { type: 'PUT', pattern: 'PAVIO DE REVERSÃO (BAIXA)' };
    
    return null;
  };

  const updateData = async () => {
    try {
      const res = await fetch(`http://localhost:8000/get_data/${activeAsset}`);
      const data = await res.json();
      if (data.candles && data.candles.length > 0) {
        setCandles(data.candles);
        setBalance(data.balance);
        if (isRunning) checkLogic(data.candles);
      }
    } catch (e) { console.error("Erro de conexão"); }
  };

  const checkLogic = async (data: Candle[]) => {
    // Pegamos a última vela FECHADA (a penúltima do array, pois a última ainda está se mexendo)
    const closedCandle = data[data.length - 2]; 
    if (!closedCandle || isExecuting.current) return;

    // REGRA DE OURO: Só processa se for uma vela nova
    if (closedCandle.time <= lastProcessedTime.current) return;

    const history = data.slice(-40, -2);
    const resistance = Math.max(...history.map(c => c.high));
    const support = Math.min(...history.map(c => c.low));

    // Validação de Região + Pavio na vela que fechou
    const hitResistance = closedCandle.high >= (resistance * 0.9999);
    const hitSupport = closedCandle.low <= (support * 1.0001);
    const reversal = analyzeReversal(closedCandle);

    let direction: 'call' | 'put' | null = null;
    let reason = "";

    if (hitResistance && reversal?.type === 'PUT') {
        direction = 'put';
        reason = "RESISTÊNCIA + REJEIÇÃO DE TOPO";
    } else if (hitSupport && reversal?.type === 'CALL') {
        direction = 'call';
        reason = "SUPORTE + REJEIÇÃO DE FUNDO";
    }

    if (direction) {
      isExecuting.current = true;
      lastProcessedTime.current = closedCandle.time; // Marca essa vela como processada

      addLog(`🎯 VELA FECHADA! Validando sinal em ${activeAsset}...`, 'info');
      addLog(`📡 PADRÃO: ${reason}`, 'signal');
      
      try {
        const response = await fetch('http://localhost:8000/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ asset: activeAsset, direction, amount: config.entryValue })
        });
        const result = await response.json();
        if (result.status) {
            addLog(`💰 ENTRADA NO NASCIMENTO EXECUTADA! ID: ${result.id}`, 'success');
        } else {
            addLog(`⚠️ SINAL CANCELADO: Sem payout na virada.`, 'warning');
        }
      } catch (err) { 
          addLog(`❌ Erro no servidor.`, 'error');
      } finally { 
          isExecuting.current = false; 
      }
    } else {
        // Se a vela fechou e não deu sinal, marcamos como processada para não repetir
        lastProcessedTime.current = closedCandle.time;
    }
  };

  useEffect(() => {
    const interval = setInterval(updateData, 1000); // Poll mais rápido para não perder o nascimento
    return () => clearInterval(interval);
  }, [activeAsset, isRunning]);

  return (
    <div className="flex h-screen bg-[#090014] text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="w-80 border-r border-purple-900/30 p-6 flex flex-col bg-[#130424] z-20 shadow-2xl">
        <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-800 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-900/40">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4L3 20H21L12 4Z" fill="white" stroke="white" strokeWidth="1" strokeLinejoin="round"/>
                </svg>
            </div>
            <h1 className="text-2xl font-black italic tracking-tighter">
                <span className="text-white">PRISMA</span>
                <span className="text-purple-500 ml-1">IA</span>
            </h1>
        </div>
        
        <div className="bg-[#240a45] p-6 rounded-[32px] border border-purple-500/10 mb-8 shadow-inner">
          <p className="text-[10px] text-purple-400 font-black uppercase mb-1 tracking-[0.2em]">Balanço Atual</p>
          <p className="text-3xl font-mono text-emerald-400 font-black tracking-tighter">
            $ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="space-y-4 mb-8">
            <label className="text-[10px] font-black text-purple-600 uppercase ml-2">Monitoramento Ativo</label>
            <select 
                value={activeAsset} 
                onChange={(e) => {
                    setActiveAsset(e.target.value);
                    lastProcessedTime.current = 0; // Reset ao trocar ativo
                }}
                className="w-full bg-[#090014] border border-purple-900/30 p-4 rounded-2xl text-xs font-bold text-purple-100 outline-none"
            >
                {Object.entries(ASSETS_BY_CATEGORY).map(([category, assets]) => (
                    <optgroup key={category} label={category} className="bg-[#130424] text-purple-500">
                        {assets.map(asset => (
                            <option key={asset} value={asset}>{asset}</option>
                        ))}
                    </optgroup>
                ))}
            </select>
        </div>

        <button 
          onClick={() => setIsRunning(!isRunning)}
          className={`w-full py-5 rounded-[24px] font-black text-sm transition-all transform active:scale-95 ${
              isRunning ? 'bg-gradient-to-r from-red-600 to-rose-800' : 'bg-gradient-to-r from-purple-600 to-indigo-700'
          }`}
        >
          {isRunning ? 'DESATIVAR IA' : 'ATIVAR PRISMA IA'}
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-[#090014]">
        <div className="flex-1 p-6 flex flex-col">
          <div className="bg-[#130424] flex-1 rounded-[48px] border border-purple-900/20 overflow-hidden shadow-2xl relative">
            <LiveChart data={candles} assetName={activeAsset} />
          </div>
        </div>

        <div className="h-80 p-6 pt-0 grid grid-cols-3 gap-6">
           <div className="col-span-2 bg-[#130424] rounded-[40px] border border-purple-900/10 overflow-hidden shadow-2xl">
                <ConsoleLog logs={logs} />
           </div>
           
           <div className="bg-[#130424] rounded-[40px] border border-purple-900/10 p-8 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="text-[10px] font-black text-purple-700 mb-6 uppercase tracking-[0.2em]">Tecnologia Prisma</h3>
                <div className="space-y-5">
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-purple-400 font-bold">Estado:</span>
                        <span className={`text-[10px] px-3 py-1 rounded-full font-black ${isRunning ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}>
                            {isRunning ? "SINCRONIZADO" : "PAUSADO"}
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-purple-400 font-bold">Engine IA:</span>
                        <span className="text-xs font-black text-purple-400 uppercase">PRISMA IA</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-purple-400 font-bold">Entrada:</span>
                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">NASCIMENTO DE VELA</span>
                    </div>
                </div>
              </div>
              <div className="pt-6 border-t border-purple-900/10">
                 <p className="text-[10px] text-purple-900 font-bold leading-relaxed italic">
                    Aguardando fechamento da vela para validação de pavio instititucional.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;