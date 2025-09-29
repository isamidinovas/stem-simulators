
import React from 'react';
import type { SpoutData } from '../types';

interface DataTableProps {
    spoutData: SpoutData[];
    t: (key: string) => string;
}

export const DataTable: React.FC<DataTableProps> = ({ spoutData, t }) => {
    const headers = ['outletHeader', 'depthHeader', 'pressureHeader', 'velocityHeader', 'rangeHeader'];

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg border border-slate-200 overflow-hidden">
             <h2 className="text-lg font-semibold text-sky-700 pb-2 mb-4">{t('realTimeDataHeader')}</h2>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-sm">
                    <thead>
                        <tr className="bg-slate-100">
                            {headers.map(headerKey => (
                                <th key={headerKey} className="p-3 font-semibold text-slate-600 text-left border-b-2 border-slate-200">
                                    {t(headerKey)}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="text-slate-700">
                        {spoutData.map((data, index) => (
                            <tr key={index} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                                <td className="p-3 font-semibold text-center text-sky-700 bg-slate-100">#{index + 1}</td>
                                <td className="p-3 text-right font-mono">{data.depth.toFixed(2)}</td>
                                <td className="p-3 text-right font-mono">{data.pressure.toFixed(2)}</td>
                                <td className="p-3 text-right font-mono">{data.velocity.toFixed(2)}</td>
                                <td className="p-3 text-right font-mono">{data.range.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
