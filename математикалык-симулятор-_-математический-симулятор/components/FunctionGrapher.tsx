
import React, { useState, useMemo } from 'react';
import { MathItem, Parameter, LocalizedString } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface FunctionGrapherProps {
  item: MathItem;
  language: keyof LocalizedString;
  labels: {
    parametersTitle: string;
    graphTitle: string;
  };
}

const FunctionGrapher: React.FC<FunctionGrapherProps> = ({ item, language, labels }) => {
  const initialParams = useMemo(() => 
    item.parameters?.reduce((acc, p) => ({ ...acc, [p.name]: p.defaultValue }), {}) || {},
  [item.parameters]);

  const [params, setParams] = useState<{[key: string]: number}>(initialParams);

  const data = useMemo(() => {
    if (item.generatePoints) {
      return item.generatePoints(params, { min: -10, max: 10 });
    }
    return [];
  }, [params, item]);

  const handleParamChange = (name: string, value: number) => {
    setParams(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full">
      <div className="w-full lg:w-1/3 bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{labels.parametersTitle}</h3>
        <div className="text-2xl font-mono text-slate-600 bg-slate-100 p-3 rounded-md mb-6 text-center">
            {item.formulaComponent}
        </div>
        <div className="space-y-6">
          {item.parameters?.map((p: Parameter) => (
            <div key={p.name}>
              <div className="flex justify-between items-center mb-1">
                <label className="font-medium text-slate-700">{p.label[language]}</label>
                <span className="font-mono text-sky-600 bg-sky-100 px-2 py-0.5 rounded-md text-sm">{params[p.name].toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={p.min}
                max={p.max}
                step={p.step}
                value={params[p.name]}
                onChange={(e) => handleParamChange(p.name, parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-2/3 h-[400px] lg:h-auto bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800 mb-4">{labels.graphTitle}</h3>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0"/>
            <XAxis dataKey="x" type="number" domain={[-10, 10]} ticks={[-10, -5, 0, 5, 10]} stroke="#64748b" />
            <YAxis domain={[-10, 10]} allowDataOverflow={true} stroke="#64748b"/>
            <Tooltip
              formatter={(value: number) => value.toFixed(2)}
              labelFormatter={(label: number) => `x = ${label.toFixed(2)}`}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(5px)',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="y" stroke="#0ea5e9" strokeWidth={3} dot={false} name={item.formula} />
             <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#aaa" />
             <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#aaa" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FunctionGrapher;
