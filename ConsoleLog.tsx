import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface ConsoleLogProps {
  logs: LogEntry[];
}

const ConsoleLog: React.FC<ConsoleLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const getLogColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'error': return 'text-rose-400';
      case 'success': return 'text-emerald-400';
      case 'signal': return 'text-amber-400';
      case 'warning': return 'text-orange-400';
      default: return 'text-purple-300';
    }
  };

  return (
    <div className="bg-theme-surface rounded-lg border border-theme-border flex flex-col h-full overflow-hidden shadow-inner">
      <div className="px-4 py-2 bg-theme-surfaceHighlight border-b border-theme-border flex justify-between items-center">
        <h3 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">System Logs</h3>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500"></div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5 custom-scrollbar">
        {logs.length === 0 && (
          <div className="text-purple-500/50 italic">Waiting for connection...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3 animate-fade-in">
            <span className="text-purple-600/70 min-w-[70px]">
              {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            <span className={`${getLogColor(log.type)} break-all`}>
              {log.type === 'signal' && '🎯 '}
              {log.type === 'success' && '💰 '}
              {log.type === 'error' && '📉 '}
              {log.message}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default ConsoleLog;