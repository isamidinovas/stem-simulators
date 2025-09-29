import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceDot } from 'recharts';

interface ChartProps {
    text: { [key: string]: any };
    waveSpeed: number;
    frequency: number;
    color: string;
}

export const WavelengthFrequencyChart: React.FC<ChartProps> = ({ text, waveSpeed, frequency, color }) => {
    const data = useMemo(() => {
        const points = [];
        // Уменьшено количество точек для лучшей видимости
        for (let f = 0.2; f <= 5; f += 0.3) {
            points.push({
                frequency: f,
                wavelength: waveSpeed / f,
            });
        }
        return points;
    }, [waveSpeed]);

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl aspect-video lg:aspect-[2/1]">
            <h3 className="text-lg font-semibold text-center mb-4">{text.chartTitle}</h3>
            <ResponsiveContainer width="100%" height="85%">
                <LineChart
                    data={data}
                    margin={{ top: 55, right: 30, left: 20, bottom: 20 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis 
                        dataKey="frequency" 
                        type="number"
                        domain={[0.2, 5]}
                        stroke="#9ca3af"
                        tick={{ fill: '#e5e7eb', fontSize: 12 }} 
                        label={{ value: text.chartXAxis, position: 'insideBottom', offset: -15, fill: '#e5e7eb' }} 
                    />
                    <YAxis
                        stroke="#9ca3af"
                        tick={{ fill: '#e5e7eb', fontSize: 12 }}
                        label={{ value: text.chartYAxis, angle: -90, position: 'insideLeft', fill: '#e5e7eb' }} 
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563' }}
                        labelStyle={{ color: '#d1d5db' }}
                        formatter={(value: number) => [`${value.toFixed(2)} m`, text.obsWavelength]}
                    />
                    <Line 
                        type="natural" 
                        dataKey="wavelength" 
                        stroke={color} 
                        strokeWidth={3} 
                        dot={false}
                        activeDot={{ r: 8, stroke: '#1f2937', strokeWidth: 2 }}
                    />
                    {/* Fix: Removed unsupported 'isFront' prop from ReferenceDot to resolve TypeScript error. */}
                    <ReferenceDot 
                        x={frequency} 
                        y={waveSpeed / frequency} 
                        r={8} 
                        fill={color} 
                        stroke="#1f2937" 
                        strokeWidth={2}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};