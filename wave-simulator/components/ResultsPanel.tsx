import React from 'react';
import { Wave } from '../types';

interface ResultsPanelProps {
    text: { [key: string]: any };
    waves: Wave[];
    waveSpeed: number;
}

const ResultRow: React.FC<{ label: string; value: string; }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-2 px-3 even:bg-gray-700/50 rounded-md">
        <dt className="text-gray-400">{label}</dt>
        <dd className="font-mono text-cyan-400">{value}</dd>
    </div>
);

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ text, waves, waveSpeed }) => {
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl">
            <h2 className="text-xl font-bold text-center mb-4">{text.observationsHeader}</h2>
            {waves.map((wave, index) => {
                const period = 1 / wave.frequency;
                const wavelength = waveSpeed / wave.frequency;
                return (
                    <div key={wave.id} className={waves.length > 1 ? 'mb-4 border-b-2 border-gray-700 pb-4' : ''}>
                        {waves.length > 1 && <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                             <div className="w-4 h-4 rounded-full" style={{backgroundColor: wave.color}}></div>
                            Wave {wave.id}
                        </h3>}
                        <dl className="flex flex-col gap-1">
                            <ResultRow label={text.obsFrequency} value={`${wave.frequency.toFixed(2)} Hz`} />
                            <ResultRow label={text.obsPeriod} value={`${period.toFixed(2)} s`} />
                            <ResultRow label={text.obsWaveSpeed} value={`${waveSpeed.toFixed(1)} m/s`} />
                            <ResultRow label={text.obsWavelength} value={`${wavelength.toFixed(2)} m`} />
                            <ResultRow label={text.obsAmplitude} value={`${wave.amplitude.toFixed(2)} m`} />
                        </dl>
                    </div>
                );
            })}
        </div>
    );
};