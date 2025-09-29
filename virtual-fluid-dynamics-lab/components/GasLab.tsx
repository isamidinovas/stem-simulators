import React, { useState, useMemo } from 'react';
import type { GasSimState } from '../types';
import { GasSimulationCanvas } from './GasSimulationCanvas';
import { GasControlPanel } from './GasControlPanel';
import { TheorySection } from './TheorySection';

interface GasLabProps {
    t: (key: string) => string;
}

const IDEAL_GAS_CONSTANT = 0.082057; // L·atm / (mol·K)

export const GasLab: React.FC<GasLabProps> = ({ t }) => {
    const [simState, setSimState] = useState<GasSimState>({
        volume: 15, // L
        temperature: 298, // K
        moles: 1, // mol
    });

    const handleStateChange = <K extends keyof GasSimState>(key: K, value: GasSimState[K]) => {
        setSimState(prevState => ({ ...prevState, [key]: value }));
    };
    
    const pressure = useMemo(() => {
        // Ideal Gas Law: P = nRT / V
        if (simState.volume === 0) return Infinity;
        return (simState.moles * IDEAL_GAS_CONSTANT * simState.temperature) / simState.volume;
    }, [simState]);


    return (
        <>
            <div className="w-full flex flex-col lg:flex-row gap-6">
                <div className="flex-grow">
                    <GasSimulationCanvas simState={simState} pressure={pressure} />
                </div>
                 <GasControlPanel
                    simState={simState}
                    pressure={pressure}
                    onStateChange={handleStateChange}
                    t={t}
                />
            </div>
             <TheorySection t={t} titleKey="gasTheoryHeader" contentKeys={['gasTheoryP1', 'gasTheoryP2', 'gasTheoryP3']} />
        </>
    );
};
