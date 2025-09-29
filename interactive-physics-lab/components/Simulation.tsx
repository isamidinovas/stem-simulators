import React from 'react';
import { CalculatedValues, Load, ConnectionType, LoadType } from '../types';
import { LightBulbIcon, Cog6ToothIcon as CogIcon, SunIcon, BoltIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/solid';

interface SimulationProps {
    t: (key: string) => string;
    values: CalculatedValues;
    loads: Load[];
    connectionType: ConnectionType;
    phoneBattery: { percent: number; isCharging: boolean };
}

const PowerSource: React.FC<{ voltage: number }> = ({ voltage }) => (
    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-20 h-28 bg-gray-600 border-2 border-gray-500 rounded-lg flex flex-col justify-around items-center p-2 text-white z-20">
        <div className="font-bold text-xl">+</div>
        <div className="text-lg font-mono">{voltage.toFixed(0)}V</div>
        <div className="font-bold text-2xl">-</div>
    </div>
);

const PhoneChargerComponent: React.FC<{ calc: CalculatedValues['loadCalculations'][0] }> = ({ calc }) => (
    <div className="flex flex-col items-center z-10">
        <div className="w-16 h-12 bg-gray-200 rounded-md flex justify-center items-center">
            <BoltIcon className="w-8 h-8 text-yellow-500"/>
        </div>
        <div className="text-xs mt-1">{calc.power.toFixed(1)} W</div>
    </div>
);

const PhoneComponent: React.FC<{ battery: { percent: number, isCharging: boolean } }> = ({ battery }) => {
    const batteryColor = battery.percent < 20 ? 'bg-red-500' : 'bg-green-500';
    return (
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-32 h-64 bg-gray-900 border-4 border-gray-500 rounded-3xl p-2 flex flex-col items-center shadow-2xl z-20">
            <div className="w-full h-full bg-black rounded-2xl flex flex-col justify-center items-center p-4 space-y-2">
                <div className="w-16 h-8 border-2 border-gray-400 rounded-md p-1 flex items-center">
                    <div className={`h-full rounded-sm transition-all duration-500 ${batteryColor}`} style={{ width: `${battery.percent}%`}}></div>
                     {battery.isCharging && (
                        <BoltIcon className="absolute w-6 h-6 left-1/2 -ml-3 text-yellow-300 animate-pulse" />
                    )}
                </div>
                <span className="text-white font-mono text-lg">{battery.percent.toFixed(0)}%</span>
            </div>
        </div>
    );
};


const LoadComponent: React.FC<{ load: Load, calc: CalculatedValues['loadCalculations'][0] }> = ({ load, calc }) => {
    const brightness = Math.min(calc.power / (load.nominalPower || 100), 1);

    switch (load.type) {
        case LoadType.INCANDESCENT:
            return (
                <div className="relative flex flex-col items-center">
                    <LightBulbIcon className="w-16 h-16 text-yellow-300" style={{ opacity: 0.2 + brightness * 0.8 }}/>
                    {brightness > 0.1 && (
                        <div className="absolute -inset-2 rounded-full" style={{
                             boxShadow: `0 0 ${brightness*20}px ${brightness*10}px rgba(255, 255, 0, ${brightness * 0.7})`
                        }}></div>
                    )}
                    <div className="text-xs mt-1">{calc.power.toFixed(1)} W</div>
                </div>
            );
        case LoadType.RESISTOR: {
                const heatIntensity = Math.min(calc.power / 50, 1);
                return (
                    <div className="relative flex flex-col items-center w-24">
                        {/* Heat Haze Effect */}
                        <div className="absolute bottom-full mb-1 w-full h-16 pointer-events-none" style={{ opacity: heatIntensity }}>
                            <div className="absolute top-0 left-1/2 w-px h-full">
                                <span className="heat-wave" style={{ animationDelay: '0s' }}></span>
                                <span className="heat-wave" style={{ animationDelay: '0.7s' }}></span>
                                <span className="heat-wave" style={{ animationDelay: '1.4s' }}></span>
                            </div>
                        </div>

                        {/* Resistor Body */}
                        <div className="w-full h-8 bg-blue-200 rounded-md flex items-center justify-around border-2 border-gray-500 px-2">
                             <div className="w-1.5 h-full bg-red-500"></div>
                             <div className="w-1.5 h-full bg-green-500"></div>
                             <div className="w-1.5 h-full bg-yellow-500"></div>
                             <div className="w-1.5 h-full bg-gray-600"></div>
                        </div>
                        <div className="text-xs mt-1">{calc.power.toFixed(1)} W</div>
                    </div>
                );
            }
        case LoadType.MOTOR:
             const speed = Math.min(calc.power / 50, 1);
            return (
                 <div className="flex flex-col items-center">
                    <CogIcon className="w-16 h-16 text-gray-300" style={{ animation: speed > 0.1 ? `spin ${2 - speed * 1.8}s linear infinite` : 'none' }} />
                    <div className="text-xs mt-1">{calc.power.toFixed(1)} W</div>
                    <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                </div>
            );
        case LoadType.LED:
            const ledBrightness = Math.min(calc.power / 2, 1);
            return (
                <div className="relative flex flex-col items-center">
                    <SunIcon className="w-16 h-16 text-red-500" style={{ opacity: 0.1 + ledBrightness * 0.9 }}/>
                    {ledBrightness > 0.1 && (
                        <div className="absolute -inset-2 rounded-full" style={{
                             boxShadow: `0 0 ${ledBrightness*20}px ${ledBrightness*10}px rgba(255, 50, 50, ${ledBrightness * 0.6})`
                        }}></div>
                    )}
                    <div className="text-xs mt-1">{calc.power.toFixed(1)} W</div>
                </div>
            );
        case LoadType.PHONE_CHARGER:
            return <PhoneChargerComponent calc={calc} />;
        default:
            return null;
    }
};


export const Simulation: React.FC<SimulationProps> = ({ t, values, loads, connectionType, phoneBattery }) => {
    const loadCalcMap = new Map(values.loadCalculations.map(lc => [lc.id, lc]));
    const isDedicatedChargingMode = loads.length === 1 && loads[0].type === LoadType.PHONE_CHARGER;
    const isCharging = phoneBattery.isCharging && values.totalCurrent > 0.01;

    const renderStandardCircuit = () => {
        const hasCharger = loads.some(l => l.type === LoadType.PHONE_CHARGER);
        
        const renderLoads = () => {
            const layoutClass = connectionType === ConnectionType.SERIES ?
                "flex flex-row items-center justify-around w-full h-full" :
                "flex flex-col items-center justify-around w-full h-full";
            
            return (
                <div className={`absolute left-40 top-10 bottom-10`} style={{ right: hasCharger ? '200px' : '40px'}}>
                    <div className={`${layoutClass}`}>
                        {loads.map((load) => (
                            <div key={load.id} className="relative z-10">
                                <LoadComponent load={load} calc={loadCalcMap.get(load.id)!} />
                            </div>
                        ))}
                    </div>
                </div>
            );
        };

        const renderWires = () => {
            const wireColor = 'bg-red-500';
            const circuitRightEdge = hasCharger ? '200px' : '40px';
            const animationClassH = isCharging ? 'wire-animated-h' : '';
            const animationClassV = isCharging ? 'wire-animated-v' : '';

            if (loads.length === 1 && !hasCharger) {
                 const centerX = `calc( (100% - 128px - ${circuitRightEdge})/2 + 88px)`;
                return <>
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: '88px', top: '50%', width: `calc(${centerX} - 88px - 32px)` }}></div>
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: `calc(${centerX} + 32px)`, top: '50%', right: `calc(${circuitRightEdge})` }}></div>
                    <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ right: `calc(${circuitRightEdge})`, top: '50%', height: 'calc(50% - 98px)'}}></div>
                    <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ right: `calc(${circuitRightEdge})`, bottom: '98px', height: 'calc(50% - 98px)' }}></div>
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ bottom: '98px', left: '88px', right: `calc(${circuitRightEdge})` }}></div>
                </>
            }
            if (connectionType === ConnectionType.SERIES) {
                 const circuitWidth = `calc(100% - 128px - ${circuitRightEdge})`;
                return <>
                     <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: '88px', top: '50%', width: `calc(${circuitWidth} / ${(loads.length)} * 0.5 - 32px)` }}></div>
                    {loads.map((_, i) => (
                         <div key={i} className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ top: '50%', left: `calc(120px + ${circuitWidth} / ${loads.length} * ${i} + 32px)`, width:`calc(${circuitWidth} / ${loads.length} - 64px)`}}></div>
                    ))}
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ top: '50%', right: `calc(${circuitRightEdge})`, width: `calc(${circuitWidth} / ${(loads.length)} * 0.5 - 32px)` }}></div>
                     <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ top: '50%', right: `calc(${circuitRightEdge} - 1px)`, height: `calc(50% - 98px)` }}></div>
                     <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ bottom: '98px', right: `calc(${circuitRightEdge} - 1px)`, height: 'calc(50% - 98px)' }}></div>
                     <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ bottom: '98px', left: '88px', right: `calc(${circuitRightEdge} - 1px)` }}></div>
                </>
            }
            if (connectionType === ConnectionType.PARALLEL) {
                 const busLeft = '220px';
                 const busRight = `calc(${circuitRightEdge} + 40px)`;
                 return <>
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: '88px', top: '50%', width: `calc(${busLeft} - 88px)` }}></div>
                    <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ left: busLeft, top: '40px', bottom: '40px' }}></div>
                    <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ right: busRight, top: '40px', bottom: '40px' }}></div>
                    <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: '88px', bottom: '98px', right: busRight }}></div>
                    <div className={`absolute ${wireColor} ${animationClassV} w-1`} style={{ right: busRight, bottom: '98px', height: 'calc(100% - 98px - 40px)' }}></div>
                    {loads.map((_, i) => {
                        const top = `calc(40px + ${(i + 0.5) * (100-80/loads.length) / loads.length}%)`;
                        return (
                            <React.Fragment key={i}>
                               <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: busLeft, width: `calc(50% - ${busLeft} - 32px)`, top }}></div>
                               <div className={`absolute ${wireColor} ${animationClassH} h-1`} style={{ left: 'calc(50% + 32px)', right: busRight, top }}></div>
                            </React.Fragment>
                        )
                    })}
                </>
            }
            return null;
        }

        return (
            <>
                {renderWires()}
                {renderLoads()}
                {hasCharger && <PhoneComponent battery={phoneBattery} />}
            </>
        );
    };

    const renderChargingModeLayout = () => {
        const animationClassH = isCharging ? 'wire-animated-h' : '';
        const chargerCalc = loadCalcMap.get(loads[0].id);
        if (!chargerCalc) return null;

        const chargerCenterLeft = 'calc(50% - 4rem)';

        return (
            <>
                {/* Components */}
                <div className="absolute top-1/2 -translate-y-1/2" style={{ left: chargerCenterLeft }}>
                    <PhoneChargerComponent calc={chargerCalc} />
                </div>
                <PhoneComponent battery={phoneBattery} />

                {/* --- Wires --- */}
                {/* Power source to charger block */}
                <div className={`absolute h-1 bg-red-500 ${animationClassH}`} style={{ left: '88px', top: 'calc(50% - 32px)', width: `calc(${chargerCenterLeft} - 88px)` }}></div>
                <div className={`absolute h-1 bg-gray-500`} style={{ left: '88px', top: 'calc(50% + 32px)', width: `calc(${chargerCenterLeft} - 88px)` }}></div>
                
                {/* Vertical wires connecting to charger */}
                <div className={`absolute w-1 bg-red-500 ${isCharging ? 'wire-animated-v': ''}`} style={{ left: chargerCenterLeft, top: 'calc(50% - 32px)', height: '20px' }}></div>
                <div className="absolute w-1 bg-gray-500" style={{ left: chargerCenterLeft, top: 'calc(50% + 12px)', height: '20px' }}></div>
                
                {/* Vertical wire at source */}
                <div className="absolute w-1 bg-gray-500" style={{ left: '88px', top: 'calc(50% - 32px)', height: '64px' }}></div>


                {/* The distinct charging cable from charger to phone */}
                <div className={`absolute h-1 bg-gray-400 ${animationClassH}`} style={{ left: `calc(${chargerCenterLeft} + 4rem)`, top: '50%', right: '160px' }}></div>
            </>
        );
    };


    return (
        <div className="flex-grow flex flex-col">
            <h2 className="text-lg font-semibold text-center mb-4">{t('simulationHeader')}</h2>
            <div className="relative flex-grow bg-gray-900 border-2 border-dashed border-gray-600 rounded-md simulation-container">
                 <style>{`
                    @keyframes move-dots-h {
                        from { background-position: 0 0; }
                        to { background-position: 20px 0; }
                    }
                    .wire-animated-h {
                        background-image: linear-gradient(90deg, #fef08a 50%, transparent 50%);
                        background-size: 20px 100%;
                        animation: move-dots-h 0.4s linear infinite;
                    }
                    @keyframes move-dots-v {
                        from { background-position: 0 0; }
                        to { background-position: 0 20px; }
                    }
                    .wire-animated-v {
                        background-image: linear-gradient(0deg, #fef08a 50%, transparent 50%);
                        background-size: 100% 20px;
                        animation: move-dots-v 0.4s linear infinite;
                    }
                    @keyframes rise-and-fade {
                      0% { transform: translateY(0) scale(0.8) rotate(45deg); opacity: 1; }
                      100% { transform: translateY(-60px) scale(1.2) rotate(45deg); opacity: 0; }
                    }
                    .heat-wave {
                      position: absolute;
                      bottom: 0;
                      left: 50%;
                      width: 8px;
                      height: 12px;
                      background: rgba(200, 200, 220, 0.05);
                      border: 1px solid rgba(200, 200, 220, 0.2);
                      border-radius: 50%;
                      transform: translateX(-50%);
                      animation: rise-and-fade 2.1s ease-out infinite;
                      filter: blur(1px);
                    }
                `}</style>
                <PowerSource voltage={values.voltage} />
                
                {isDedicatedChargingMode ? renderChargingModeLayout() : renderStandardCircuit()}

            </div>
        </div>
    );
};