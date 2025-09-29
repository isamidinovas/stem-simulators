
import React, { useState, useMemo } from 'react';
import { MathItem, Variable, LocalizedString } from '../types';

interface FormulaCalculatorProps {
  item: MathItem;
  language: keyof LocalizedString;
  labels: {
      calculatorTitle: string;
      resultTitle: string;
      calculationTitle: string;
      negativeValueError: string;
  };
}

const FormulaCalculator: React.FC<FormulaCalculatorProps> = ({ item, language, labels }) => {
    const initialVars = useMemo(() =>
        item.variables?.reduce((acc, v) => ({ ...acc, [v.name]: 1 }), {}) || {},
    [item.variables]);

    const [vars, setVars] = useState<{ [key: string]: number }>(initialVars);
    const [result, setResult] = useState<{ result: number, calculation: string } | null>(null);
    const [error, setError] = useState('');

    const handleVarChange = (name: string, value: string) => {
        const numValue = parseFloat(value);
        if (value === '' || isNaN(numValue)) {
            setVars(prev => ({ ...prev, [name]: 0 }));
            return;
        }
        setVars(prev => ({ ...prev, [name]: numValue }));
    };

    const calculate = () => {
        if (item.calculate) {
            // Specific check for formulas that don't allow negative numbers
            if (['circle-area', 'pythagorean-theorem', 'rectangle-area'].includes(item.id) && Object.values(vars).some(v => v < 0)) {
                setError(labels.negativeValueError);
                setResult(null);
                return;
            }
            setError('');
            const res = item.calculate(vars);
            setResult(res);
        }
    };
    
    React.useEffect(() => {
        calculate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [vars, item]);

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-2">{labels.calculatorTitle}</h3>
            <div className="text-3xl font-mono text-slate-600 bg-slate-100 p-4 rounded-md mb-8 text-center">
                {item.formulaComponent}
            </div>
            <div className="space-y-4 mb-6">
                {item.variables?.map((v: Variable) => (
                    <div key={v.name}>
                        <label className="block font-medium text-slate-700 mb-1">{v.label[language]}</label>
                        <input
                            type="number"
                            value={vars[v.name]}
                            onChange={(e) => handleVarChange(v.name, e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
                            placeholder={`...`}
                        />
                    </div>
                ))}
            </div>
            
            {error && <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}

            {result && !error && (
                <div className="mt-6 p-6 bg-sky-50 border-l-4 border-sky-500 rounded-r-lg">
                    <h4 className="font-bold text-lg text-slate-800 mb-2">{labels.resultTitle}</h4>
                    <p className="font-mono text-2xl text-sky-600 mb-4">{result.result.toFixed(3)}</p>
                    <h4 className="font-bold text-md text-slate-700 mb-1">{labels.calculationTitle}</h4>
                    <p className="font-mono text-slate-600 bg-slate-200 p-2 rounded-md">{result.calculation}</p>
                </div>
            )}
        </div>
    );
};

export default FormulaCalculator;
