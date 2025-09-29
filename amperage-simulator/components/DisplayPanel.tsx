import React from 'react';
import { CalculatedValues, ExperimentType } from '../types';
import { PlayIcon, PauseIcon, ArrowPathIcon as RefreshIcon } from '@heroicons/react/24/solid';

interface DisplayPanelProps {
    t: (key: string) => string;
    values: CalculatedValues;
    timer: { isRunning: boolean; seconds: number };
    onTimerToggle: () => void;
    onTimerReset: () => void;
    experiment: ExperimentType;
}

const DataRow: React.FC<{ label: string; value: string; unit: string; }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-2 border-b border-gray-700">
        <span className="text-gray-400">{label}</span>
        <span className="font-mono text-lg text-cyan-300">{value} <span className="text-sm text-gray-400">{unit}</span></span>
    </div>
);

export const DisplayPanel: React.FC<DisplayPanelProps> = ({ t, values, timer, onTimerToggle, onTimerReset, experiment }) => {
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-cyan-400 border-b border-gray-700 pb-2">{t('dataPanelHeader')}</h3>
            <div className="space-y-2">
                <DataRow label={t('paramVoltage')} value={values.voltage.toFixed(1)} unit="V" />
                <DataRow label={t('paramCurrent')} value={values.totalCurrent.toFixed(3)} unit="A" />
                <DataRow label={t('paramPower')} value={values.totalPower.toFixed(2)} unit="Вт" />
                <DataRow label={t('paramResistance')} value={values.totalResistance.toFixed(1)} unit="Ω" />
                {experiment === ExperimentType.EFFICIENCY && (
                    <>
                        <DataRow label={t('powerLight')} value={values.lightPower.toFixed(2)} unit="Вт"/>
                        <DataRow label={t('powerHeat')} value={values.heatPower.toFixed(2)} unit="Вт"/>
                    </>
                )}
                <DataRow label={t('paramWork')} value={(values.work / 1000).toFixed(3)} unit="кДж" />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex justify-between items-center">
                    <span className="font-medium">{t('time')}: <span className="font-mono text-lg text-yellow-300">{formatTime(timer.seconds)}</span></span>
                    <div className="flex gap-2">
                        <button onClick={onTimerToggle} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white">
                            {timer.isRunning ? <PauseIcon className="h-5 w-5"/> : <PlayIcon className="h-5 w-5"/>}
                        </button>
                        <button onClick={onTimerReset} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full text-white">
                            <RefreshIcon className="h-5 w-5"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};