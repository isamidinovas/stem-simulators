import React, { useState, useCallback, useMemo } from 'react';
import { SimulationCanvas } from './SimulationCanvas';
import { ControlPanel } from './ControlPanel';
import { TheorySection } from './TheorySection';
import { DataTable } from './DataTable';
import type { SimState, SpoutData } from '../types';
import { INITIAL_SIM_STATE } from '../constants';

interface LiquidLabProps {
    t: (key: string) => string;
}

export const LiquidLab: React.FC<LiquidLabProps> = ({ t }) => {
    const [simState, setSimState] = useState<SimState>(INITIAL_SIM_STATE);
    const [spoutData, setSpoutData] = useState<SpoutData[]>(Array(4).fill({ depth: 0, pressure: 0, velocity: 0, range: 0 }));
    const [resetKey, setResetKey] = useState(0);

    const handleStateChange = useCallback(<K extends keyof SimState>(key: K, value: SimState[K]) => {
        setSimState(prevState => ({ ...prevState, [key]: value }));
    }, []);

    const resetSimulation = useCallback(() => {
        setSimState(INITIAL_SIM_STATE);
        setResetKey(prev => prev + 1);
    }, []);
    
    const areAnySpoutsOpen = useMemo(() => simState.spouts.some(s => s.isOpen), [simState.spouts]);

    const toggleAllSpouts = useCallback(() => {
        const newState = !areAnySpoutsOpen;
        setSimState(prevState => ({
            ...prevState,
            spouts: prevState.spouts.map(spout => ({ ...spout, isOpen: newState }))
        }));
    }, [areAnySpoutsOpen]);

    return (
        <>
            <div className="w-full flex flex-col lg:flex-row gap-6">
                <div className="flex-grow flex flex-col gap-6">
                    <SimulationCanvas
                        key={resetKey}
                        simState={simState}
                        onSimStateChange={setSimState}
                        onSpoutDataChange={setSpoutData}
                        t={t}
                    />
                    <DataTable spoutData={spoutData} t={t} />
                </div>
                <ControlPanel
                    simState={simState}
                    onStateChange={handleStateChange}
                    onReset={resetSimulation}
                    onToggleAllSpouts={toggleAllSpouts}
                    areAnySpoutsOpen={areAnySpoutsOpen}
                    t={t}
                />
            </div>
            <TheorySection t={t} titleKey="liquidTheoryHeader" contentKeys={['theoryP1', 'theoryP2', 'theoryP3']} />
        </>
    );
};
