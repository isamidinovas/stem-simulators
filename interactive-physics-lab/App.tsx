
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Language, ExperimentType, LoadType, ConnectionType, Load, CalculatedValues, GraphDataPoint } from './types';
import { TRANSLATIONS, LOAD_PROPERTIES } from './constants';
import { ControlPanel } from './components/ControlPanel';
import { DisplayPanel } from './components/DisplayPanel';
import { Simulation } from './components/Simulation';
import { GraphPanel } from './components/GraphPanel';
import { InfoPanel } from './components/InfoPanel';

const App: React.FC = () => {
    const [lang, setLang] = useState<Language>(Language.KY);
    const [experiment, setExperiment] = useState<ExperimentType>(ExperimentType.BASIC);
    const [voltage, setVoltage] = useState<number>(220);
    const [loads, setLoads] = useState<Load[]>([{ id: 1, type: LoadType.INCANDESCENT, nominalPower: 25 }]);
    const [connectionType, setConnectionType] = useState<ConnectionType>(ConnectionType.SERIES);
    const [timer, setTimer] = useState({ isRunning: false, seconds: 0 });
    const [phoneBattery, setPhoneBattery] = useState({ percent: 20, isCharging: false });

    const t = useCallback((key: string) => TRANSLATIONS[lang][key] || key, [lang]);
    
    // Reset loads to one when leaving connections experiment
    useEffect(() => {
        if (experiment !== ExperimentType.CONNECTIONS && loads.length > 1) {
            setLoads(prevLoads => [prevLoads[0]]);
        }
    }, [experiment, loads.length]);

    const circuitCalculations = useMemo(() => {
        const getResistance = (load: Load, power: number, v: number): number => {
            switch (load.type) {
                case LoadType.INCANDESCENT: {
                    const nominalP = load.nominalPower || 100;
                    const rCold = (220 * 220) / nominalP / LOAD_PROPERTIES[load.type].tempFactor;
                    const rHot = rCold * LOAD_PROPERTIES[load.type].tempFactor;
                    const powerRatio = Math.min(power / nominalP, 1);
                    return rCold + (rHot - rCold) * powerRatio;
                }
                case LoadType.RESISTOR:
                    return load.resistance || 100;
                case LoadType.MOTOR:
                     return load.motorResistance || 50;
                case LoadType.LED: {
                     const { forwardVoltage } = LOAD_PROPERTIES[load.type];
                     const seriesResistance = load.ledSeriesResistance ?? LOAD_PROPERTIES[load.type].seriesResistance;
                     if (v <= forwardVoltage) return Infinity;
                     return v * seriesResistance / (v - forwardVoltage);
                }
                case LoadType.PHONE_CHARGER: {
                    const { minVoltage } = LOAD_PROPERTIES[load.type];
                    const nominalPower = load.nominalPower ?? LOAD_PROPERTIES[load.type].nominalPower;
                    if (v < 1) return Infinity; // Prevent division by zero at low voltage
                    if (v >= minVoltage) {
                        return (v * v) / nominalPower;
                    } else {
                        const scaledPower = nominalPower * (v / minVoltage);
                        // If scaledPower is very small, resistance is very high
                        return scaledPower > 0.01 ? (v * v) / scaledPower : Infinity;
                    }
                }
                default: return Infinity;
            }
        };

        let totalResistance = 0;
        let totalCurrent = 0;
        let totalPower = 0;
        let loadCalculations: CalculatedValues['loadCalculations'] = [];

        let tempPower = loads.map(() => 0);
        let tempVoltage = loads.map(() => {
            if (connectionType === ConnectionType.PARALLEL || loads.length === 1) {
                return voltage;
            }
            return 0;
        });
        for(let i=0; i<5; i++) {
            const resistances = loads.map((load, idx) => getResistance(load, tempPower[idx], tempVoltage[idx]));
            
            if (connectionType === ConnectionType.SERIES) {
                totalResistance = resistances.reduce((acc, r) => acc + r, 0);
                totalCurrent = totalResistance > 0 ? voltage / totalResistance : 0;
                
                loadCalculations = loads.map((load, idx) => {
                    const r = resistances[idx];
                    const v = totalCurrent * r;
                    const p = v * totalCurrent;
                    tempPower[idx] = p;
                    tempVoltage[idx] = v;
                    return { id: load.id, voltage: v, current: totalCurrent, power: p, resistance: r };
                });
            } else {
                const totalConductance = resistances.reduce((acc, r) => acc + (1 / r), 0);
                totalResistance = totalConductance > 0 ? 1 / totalConductance : Infinity;
                totalCurrent = voltage / totalResistance;
                
                loadCalculations = loads.map((load, idx) => {
                    const r = resistances[idx];
                    const c = r > 0 ? voltage / r : 0;
                    const p = voltage * c;
                    tempPower[idx] = p;
                    tempVoltage[idx] = voltage;
                    return { id: load.id, voltage: voltage, current: c, power: p, resistance: r };
                });
            }
        }
        
        totalPower = loadCalculations.reduce((acc, lc) => acc + lc.power, 0);
        
        const totalEfficiency = loadCalculations.reduce((acc, lc, idx) => {
             const load = loads[idx];
             const props = LOAD_PROPERTIES[load.type];
             return acc + (lc.power * (props.efficiency || 0));
        }, 0) / (totalPower || 1);

        return {
            voltage,
            totalCurrent,
            totalPower,
            totalResistance,
            work: totalPower * timer.seconds, // work is calculated here but will be overridden
            lightPower: totalPower * totalEfficiency,
            heatPower: totalPower * (1 - totalEfficiency),
            loadCalculations,
        };
    }, [voltage, loads, connectionType, timer.seconds]);

    const calculatedValues: CalculatedValues = {
        ...circuitCalculations,
        work: circuitCalculations.totalPower * timer.seconds,
    };

    // Effect for handling the timer and battery percentage increase over time
    useEffect(() => {
        let interval: number | null = null;
        if (timer.isRunning) {
            interval = setInterval(() => {
                setTimer(prev => ({ ...prev, seconds: prev.seconds + 1 }));

                const chargerCalc = calculatedValues.loadCalculations.find(lc => {
                    const load = loads.find(l => l.id === lc.id);
                    return load?.type === LoadType.PHONE_CHARGER;
                });

                if (chargerCalc && chargerCalc.power > 1) {
                    const chargerProps = LOAD_PROPERTIES[LoadType.PHONE_CHARGER];
                    const powerToBattery = chargerCalc.power * chargerProps.efficiency;
                    const batteryCapacityWs = 15 * 3600;
                    const percentIncrease = (powerToBattery / batteryCapacityWs) * 100;
                    
                    setPhoneBattery(prev => ({
                        ...prev, // isCharging is handled by the other effect
                        percent: Math.min(100, prev.percent + percentIncrease)
                    }));
                }
            }, 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [timer.isRunning, calculatedValues, loads]);

    // Effect for instantly updating the visual charging state (isCharging flag)
    useEffect(() => {
        const chargerCalc = calculatedValues.loadCalculations.find(lc => {
            const load = loads.find(l => l.id === lc.id);
            return load?.type === LoadType.PHONE_CHARGER;
        });

        const shouldBeCharging = !!(chargerCalc && chargerCalc.power > 1);

        setPhoneBattery(prev => {
            if (prev.isCharging !== shouldBeCharging) {
                return { ...prev, isCharging: shouldBeCharging };
            }
            return prev;
        });
    }, [calculatedValues, loads]);


    const handleTimerToggle = () => setTimer(prev => ({ ...prev, isRunning: !prev.isRunning }));
    const handleTimerReset = () => {
        setTimer({ isRunning: false, seconds: 0 });
        setPhoneBattery(prev => ({ ...prev, percent: 20 })); // Reset battery on timer reset
    };

    const handleLoadChange = (index: number, updatedLoad: Load) => {
        const newLoads = [...loads];
        newLoads[index] = updatedLoad;
        setLoads(newLoads);
    };
    
    const addLoad = () => {
        const newId = (loads.length > 0 ? Math.max(...loads.map(l => l.id)) : 0) + 1;
        setLoads([...loads, { id: newId, type: LoadType.INCANDESCENT, nominalPower: 25 }]);
    };
    
    const removeLoad = (id: number) => {
        if (loads.length > 1) {
            setLoads(loads.filter(l => l.id !== id));
        }
    };
    
    const graphData: GraphDataPoint[] = useMemo(() => {
        if (experiment !== ExperimentType.GRAPHS) return [];
        const data: GraphDataPoint[] = [];
        for (let v = 0; v <= 250; v += 5) {
            const load = loads[0] || { type: LoadType.RESISTOR, resistance: 100 };
            let resistance = 100;
             switch (load.type) {
                case LoadType.INCANDESCENT:
                    resistance = (220 * 220) / (load.nominalPower || 100);
                    break;
                case LoadType.RESISTOR:
                    resistance = load.resistance || 100;
                    break;
                case LoadType.MOTOR:
                    resistance = load.motorResistance || 50;
                    break;
                case LoadType.LED: {
                    const { forwardVoltage } = LOAD_PROPERTIES[LoadType.LED];
                    const seriesResistance = load.ledSeriesResistance ?? LOAD_PROPERTIES[LoadType.LED].seriesResistance;
                    resistance = v > forwardVoltage ? v * seriesResistance / (v - forwardVoltage) : Infinity;
                    break;
                }
                case LoadType.PHONE_CHARGER: {
                    const { minVoltage } = LOAD_PROPERTIES[load.type];
                    const nominalPower = load.nominalPower ?? LOAD_PROPERTIES[load.type].nominalPower;
                     if (v >= minVoltage) resistance = (v * v) / nominalPower;
                     else resistance = (v * v) / (nominalPower * (v/minVoltage) || 1);
                    break;
                }
            }

            const current = resistance > 0 && resistance !== Infinity ? v / resistance : 0;
            const power = v * current;
            data.push({ voltage: v, current, power });
        }
        return data;
    }, [experiment, loads]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 p-4 md:p-8 font-sans">
            <div className="max-w-screen-2xl mx-auto">
                <header className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl md:text-4xl font-bold text-cyan-400">{t('mainTitle')}</h1>
                    <div className="flex gap-2">
                        <button onClick={() => setLang(Language.KY)} className={`px-4 py-1 rounded-full text-sm transition-colors ${lang === Language.KY ? 'bg-cyan-500 text-white shadow' : 'bg-gray-700 hover:bg-gray-600'}`}>Кыргызча</button>
                        <button onClick={() => setLang(Language.RU)} className={`px-4 py-1 rounded-full text-sm transition-colors ${lang === Language.RU ? 'bg-cyan-500 text-white shadow' : 'bg-gray-700 hover:bg-gray-600'}`}>Русский</button>
                    </div>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <ControlPanel
                            t={t}
                            experiment={experiment}
                            setExperiment={setExperiment}
                            voltage={voltage}
                            setVoltage={setVoltage}
                            loads={loads}
                            handleLoadChange={handleLoadChange}
                            addLoad={addLoad}
                            removeLoad={removeLoad}
                            connectionType={connectionType}
                            setConnectionType={setConnectionType}
                        />
                        <DisplayPanel
                            t={t}
                            values={calculatedValues}
                            timer={timer}
                            onTimerToggle={handleTimerToggle}
                            onTimerReset={handleTimerReset}
                            experiment={experiment}
                        />
                    </div>
                    <div className="lg:col-span-2 bg-gray-800 rounded-lg p-4 shadow-2xl min-h-[600px] flex flex-col">
                        {experiment === ExperimentType.GRAPHS ? (
                            <GraphPanel t={t} data={graphData} />
                        ) : (
                            <>
                                <Simulation t={t} values={calculatedValues} loads={loads} connectionType={connectionType} phoneBattery={phoneBattery} />
                                <InfoPanel t={t} />
                            </>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
