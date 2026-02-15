import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { Candle } from '../types';

interface LiveChartProps {
  data: Candle[];
  assetName: string;
  signals?: { price: number; type: 'call' | 'put'; time: number }[];
}

const LiveChart: React.FC<LiveChartProps> = ({ data, assetName, signals }) => {
  if (data.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center text-purple-500/50">
        Waiting for market data...
      </div>
    );
  }

  const lastPrice = data[data.length - 1].close;
  const prevPrice = data[data.length - 2]?.close || lastPrice;
  const isUp = lastPrice >= prevPrice;

  // Simple formatting for the tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-theme-surface border border-theme-border p-2 rounded shadow-lg text-xs">
          <p className="text-purple-300 mb-1">{new Date(label * 1000).toLocaleTimeString()}</p>
          <p className="text-white">Price: <span className="font-mono text-fuchsia-400">{payload[0].value.toFixed(5)}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-center px-4 py-3 border-b border-theme-border bg-theme-surfaceHighlight/50">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-white">{assetName}</h2>
          <span className={`text-sm font-mono ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
            {lastPrice.toFixed(5)}
          </span>
        </div>
        <div className="flex items-center gap-2">
           <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-purple-400 uppercase tracking-wider">Live Market</span>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-0 pt-4 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isUp ? "#10b981" : "#f43f5e"} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={isUp ? "#10b981" : "#f43f5e"} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#3b0764" vertical={false} />
            <XAxis 
              dataKey="time" 
              hide={true} 
              domain={['dataMin', 'dataMax']}
            />
            <YAxis 
              orientation="right" 
              domain={['auto', 'auto']} 
              tickFormatter={(val) => val.toFixed(5)}
              stroke="#a855f7"
              fontSize={11}
              tickMargin={10}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="close" 
              stroke={isUp ? "#10b981" : "#f43f5e"} 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              isAnimationActive={false}
            />
            <ReferenceLine y={lastPrice} stroke={isUp ? "#10b981" : "#f43f5e"} strokeDasharray="3 3" />
            
            {signals?.map((sig, idx) => (
                <ReferenceLine 
                    key={idx} 
                    y={sig.price} 
                    stroke={sig.type === 'call' ? '#10b981' : '#f43f5e'} 
                    strokeDasharray="5 5"
                    label={{ position: 'left', value: sig.type.toUpperCase(), fill: sig.type === 'call' ? '#10b981' : '#f43f5e', fontSize: 10 }}
                />
            ))}

          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LiveChart;