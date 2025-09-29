import React from 'react';
import { ExperimentType, LoadType, ConnectionType, Load } from '../types';
import { ArrowsRightLeftIcon as SwitchHorizontalIcon, ChartBarIcon, BeakerIcon, BoltIcon as LightningBoltIcon } from '@heroicons/react/24/solid';
import { CustomSelect } from './CustomSelect';

interface ControlPanelProps {
    t: (key: string) => string;
    experiment: ExperimentType;
    setExperiment: (exp: ExperimentType) => void;
    voltage: number;
    setVoltage: (v: number) => void;
    loads: Load[];
    handleLoadChange: (index: number, updatedLoad: Load) => void;
    addLoad: () => void;
    removeLoad: (id: number) => void;
    connectionType: ConnectionType;
    setConnectionType: (type: ConnectionType) => void;
}

const experimentOptions = [
    { id: ExperimentType.BASIC, labelKey: 'expBasic', icon: BeakerIcon },
    { id: ExperimentType.GRAPHS, labelKey: 'expGraphs', icon: ChartBarIcon },
    { id: ExperimentType.CONNECTIONS, labelKey: 'expConnections', icon: SwitchHorizontalIcon },
    { id: ExperimentType.EFFICIENCY, labelKey: 'expEfficiency', icon: LightningBoltIcon },
];

export const ControlPanel: React.FC<ControlPanelProps> = ({
    t, experiment, setExperiment, voltage, setVoltage, loads, handleLoadChange, addLoad, removeLoad, connectionType, setConnectionType
}) => {
    
    const renderLoadControls = (load: Load, index: number) => {
        const onTypeChange = (newType: LoadType) => {
            const newLoadDefaults: Partial<Load> = {};
            switch (newType) {
                case LoadType.INCANDESCENT:
                    newLoadDefaults.nominalPower = 25;
                    break;
                case LoadType.RESISTOR:
                    newLoadDefaults.resistance = 100;
                    break;
                case LoadType.MOTOR:
                    newLoadDefaults.motorResistance = 50;
                    break;
                case LoadType.LED:
                    newLoadDefaults.ledSeriesResistance = 20;
                    break;
                case LoadType.PHONE_CHARGER:
                    newLoadDefaults.nominalPower = 15;
                    break;
            }
            handleLoadChange(index, { id: load.id, type: newType, ...newLoadDefaults });
        };

        const loadTypeOptions = [
            { value: LoadType.INCANDESCENT, label: t('loadIncandescent') },
            { value: LoadType.RESISTOR, label: t('loadResistor') },
            { value: LoadType.MOTOR, label: t('loadMotor') },
            { value: LoadType.LED, label: t('loadLed') },
            { value: LoadType.PHONE_CHARGER, label: t('loadPhoneCharger') },
        ];
        
        return (
            <div key={load.id} className="bg-gray-700 p-3 rounded-md space-y-3">
                 <div className="flex justify-between items-center">
                    <CustomSelect
                        value={load.type}
                        onChange={(value) => onTypeChange(value as LoadType)}
                        options={loadTypeOptions}
                        className="w-full"
                    />
                    {loads.length > 1 && (
                         <button onClick={() => removeLoad(load.id)} className="ml-2 text-red-400 hover:text-red-300 transition-colors flex-shrink-0 text-2xl font-bold leading-none">&times;</button>
                    )}
                </div>

                {load.type === LoadType.INCANDESCENT && (
                    <div>
                        <label className="text-sm font-medium">{t('bulbPower')}</label>
                        <CustomSelect
                            value={load.nominalPower || 25}
                            onChange={(val) => handleLoadChange(index, { ...load, nominalPower: Number(val) })}
                            options={[
                                { value: 25, label: '25 Вт' },
                                { value: 60, label: '60 Вт' },
                                { value: 100, label: '100 Вт' },
                            ]}
                            className="mt-1"
                        />
                    </div>
                )}
                {load.type === LoadType.RESISTOR && (
                    <div>
                        <label className="text-sm font-medium">{t('resistance')} ({load.resistance || 100} Ω)</label>
                        <input
                            type="range"
                            min="10"
                            max="1000"
                            step="10"
                            value={load.resistance || 100}
                            onChange={(e) => handleLoadChange(index, { ...load, resistance: parseInt(e.target.value) })}
                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer mt-1"
                        />
                    </div>
                )}
                 {load.type === LoadType.MOTOR && (
                    <div>
                        <label className="text-sm font-medium">{t('motorResistance')} ({load.motorResistance || 50} Ω)</label>
                        <input
                            type="range"
                            min="10"
                            max="200"
                            step="5"
                            value={load.motorResistance || 50}
                            onChange={(e) => handleLoadChange(index, { ...load, motorResistance: parseInt(e.target.value) })}
                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer mt-1"
                        />
                    </div>
                )}
                {load.type === LoadType.LED && (
                    <div>
                        <label className="text-sm font-medium">{t('ledSeriesResistance')} ({load.ledSeriesResistance || 20} Ω)</label>
                        <input
                            type="range"
                            min="5"
                            max="100"
                            step="1"
                            value={load.ledSeriesResistance || 20}
                            onChange={(e) => handleLoadChange(index, { ...load, ledSeriesResistance: parseInt(e.target.value) })}
                            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer mt-1"
                        />
                    </div>
                )}
                {load.type === LoadType.PHONE_CHARGER && (
                    <div>
                        <label className="text-sm font-medium">{t('chargerPower')}</label>
                        <CustomSelect
                             value={load.nominalPower || 15}
                             onChange={(val) => handleLoadChange(index, { ...load, nominalPower: Number(val) })}
                             options={[
                                 { value: 5, label: '5 Вт (Стандартная)' },
                                 { value: 15, label: '15 Вт (Быстрая)' },
                                 { value: 25, label: '25 Вт (Очень быстрая)' },
                             ]}
                             className="mt-1"
                        />
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-cyan-400 border-b border-gray-700 pb-2">{t('controlsHeader')}</h3>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-2">{t('selectExperiment')}</label>
                    <div className="grid grid-cols-2 gap-2">
                        {experimentOptions.map(opt => (
                            <button
                                key={opt.id}
                                onClick={() => setExperiment(opt.id)}
                                className={`flex items-center justify-center gap-2 p-2 rounded-md text-sm transition-colors ${experiment === opt.id ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
                            >
                                <opt.icon className="h-5 w-5"/>
                                {t(opt.labelKey)}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">{t('voltage')} ({voltage} V)</label>
                    <input
                        type="range"
                        min="0"
                        max="250"
                        step="1"
                        value={voltage}
                        onChange={(e) => setVoltage(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                {experiment === ExperimentType.CONNECTIONS && (
                    <div>
                        <label className="block text-sm font-medium mb-2">{t('connectionType')}</label>
                        <div className="flex gap-2">
                            <button onClick={() => setConnectionType(ConnectionType.SERIES)} className={`flex-1 p-2 rounded-md text-sm ${connectionType === ConnectionType.SERIES ? 'bg-cyan-600' : 'bg-gray-700'}`}>{t('series')}</button>
                            <button onClick={() => setConnectionType(ConnectionType.PARALLEL)} className={`flex-1 p-2 rounded-md text-sm ${connectionType === ConnectionType.PARALLEL ? 'bg-cyan-600' : 'bg-gray-700'}`}>{t('parallel')}</button>
                        </div>
                    </div>
                )}
                
                <div className="space-y-2">
                    {loads.map(renderLoadControls)}
                </div>

                {experiment === ExperimentType.CONNECTIONS && (
                    <button onClick={addLoad} className="w-full bg-cyan-700 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded transition-colors">
                        {t('addLoad')}
                    </button>
                )}
            </div>
        </div>
    );
};