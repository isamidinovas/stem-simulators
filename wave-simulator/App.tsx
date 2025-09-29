import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ControlsPanel } from './components/ControlsPanel';
import { SimulationCanvas } from './components/SimulationCanvas';
import { ResultsPanel } from './components/ResultsPanel';
import { InfoPanel } from './components/InfoPanel';
import { WavelengthFrequencyChart } from './components/WavelengthFrequencyChart';
import { LanguageToggle } from './components/LanguageToggle';
import { useAudio } from './hooks/useAudio';
import { Language, Medium, SimulationMode, Wave, WaveType, PlaybackSpeed } from './types';
import { translations, WAVE_COLORS, MEDIUM_PROPERTIES } from './constants';

const App: React.FC = () => {
    const [lang, setLang] = useState<Language>('ky');
    const [waves, setWaves] = useState<Wave[]>([
        {
            id: 1,
            frequency: 1.0,
            amplitude: 1.0,
            color: WAVE_COLORS[0],
            enabled: true,
        },
        {
            id: 2,
            frequency: 1.5,
            amplitude: 0.75,
            color: WAVE_COLORS[1],
            enabled: false,
        },
    ]);
    const [activeWaveId, setActiveWaveId] = useState<number>(1);
    
    const [simulationMode, setSimulationMode] = useState<SimulationMode>('SINGLE_WAVE');
    const [waveType, setWaveType] = useState<WaveType>('TRANSVERSE');

    const [medium, setMedium] = useState<Medium>('AIR');
    const [temperature, setTemperature] = useState(20);
    const [density, setDensity] = useState(MEDIUM_PROPERTIES.AIR.density);
    const [elasticity, setElasticity] = useState(MEDIUM_PROPERTIES.AIR.elasticity);
    const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(PlaybackSpeed.REALTIME);

    const [isSoundOn, setIsSoundOn] = useState(false);
    const { play, stop, setFrequency } = useAudio();

    const text = translations[lang];

    const waveSpeed = useMemo(() => {
        if (medium === 'AIR') {
            return 331.3 + 0.606 * temperature;
        }
        return Math.sqrt(elasticity / density);
    }, [medium, temperature, elasticity, density]);
    
    const activeWave = useMemo(() => waves.find(w => w.id === activeWaveId)!, [waves, activeWaveId]);

    const handleWaveChange = (id: number, newProps: Partial<Wave>) => {
        setWaves(prev => prev.map(w => w.id === id ? { ...w, ...newProps } : w));
    };

    const handleMediumChange = (newMedium: Medium) => {
        if (newMedium !== 'CUSTOM') {
            const props = MEDIUM_PROPERTIES[newMedium as 'AIR' | 'WATER' | 'STEEL'];
            setElasticity(props.elasticity);
            setDensity(props.density);
            if (newMedium === 'AIR') {
                setTemperature(20);
            }
        }
        setMedium(newMedium);
    };

    const handleElasticityChange = (newElasticity: number) => {
        setElasticity(newElasticity);
        setMedium('CUSTOM');
    };
    
    const handleDensityChange = (newDensity: number) => {
        setDensity(newDensity);
        setMedium('CUSTOM');
    };


    const handleReset = () => {
        setWaves([
            { id: 1, frequency: 1.0, amplitude: 1.0, color: WAVE_COLORS[0], enabled: true },
            { id: 2, frequency: 1.5, amplitude: 0.75, color: WAVE_COLORS[1], enabled: false }
        ]);
        setActiveWaveId(1);
        setSimulationMode('SINGLE_WAVE');
        setWaveType('TRANSVERSE');
        setMedium('AIR');
        setTemperature(20);
        setElasticity(MEDIUM_PROPERTIES.AIR.elasticity);
        setDensity(MEDIUM_PROPERTIES.AIR.density);
        setPlaybackSpeed(PlaybackSpeed.REALTIME);
        setIsSoundOn(false);
        stop();
    };

    useEffect(() => {
        if (simulationMode === 'COMPARE') {
            setWaves(prev => prev.map(w => ({ ...w, enabled: true })));
            setWaveType('TRANSVERSE'); 
        } else if (simulationMode === 'SINGLE_WAVE') {
            setWaves(prev => prev.map(w => w.id === activeWaveId ? { ...w, enabled: true } : { ...w, enabled: false }));
        } else {
             setWaves(prev => prev.map(w => w.id === 1 ? { ...w, enabled: true } : { ...w, enabled: false }));
             setActiveWaveId(1);
        }
    }, [simulationMode, activeWaveId]);

    useEffect(() => {
        if (isSoundOn) {
            play();
            setFrequency(activeWave.frequency * 200 + 100);
        } else {
            stop();
        }
    }, [isSoundOn, activeWave, play, stop, setFrequency]);

    const toggleSound = useCallback(() => setIsSoundOn(prev => !prev), []);

    return (
        <div className="bg-gray-900 text-gray-200 min-h-screen font-sans">
            <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg p-4 sticky top-0 z-20">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-cyan-400 tracking-wider">{text.pageTitle}</h1>
                    <LanguageToggle lang={lang} setLang={setLang} />
                </div>
            </header>
            
            <main className="container mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <aside className="lg:col-span-1 flex flex-col gap-6">
                    <ControlsPanel
                        text={text}
                        waves={waves}
                        activeWaveId={activeWaveId}
                        onWaveChange={handleWaveChange}
                        onActiveWaveChange={setActiveWaveId}
                        medium={medium}
                        onMediumChange={handleMediumChange}
                        temperature={temperature}
                        onTemperatureChange={setTemperature}
                        elasticity={elasticity}
                        onElasticityChange={handleElasticityChange}
                        density={density}
                        onDensityChange={handleDensityChange}
                        playbackSpeed={playbackSpeed}
                        onPlaybackSpeedChange={setPlaybackSpeed}
                        simulationMode={simulationMode}
                        onSimulationModeChange={setSimulationMode}
                        waveType={waveType}
                        onWaveTypeChange={setWaveType}
                        isSoundOn={isSoundOn}
                        onToggleSound={toggleSound}
                        onReset={handleReset}
                    />
                    <ResultsPanel
                        text={text}
                        waves={waves.filter(w => w.enabled)}
                        waveSpeed={waveSpeed}
                    />
                </aside>

                <div className="lg:col-span-2 flex flex-col gap-6">
                     <h2 className="text-xl font-bold text-center text-white">{text.mainTitle}</h2>
                    <div className="rounded-lg shadow-xl relative aspect-video overflow-hidden">
                       <SimulationCanvas 
                            waves={waves.filter(w => w.enabled)} 
                            waveSpeed={waveSpeed}
                            playbackSpeed={playbackSpeed}
                            simulationMode={simulationMode}
                            waveType={waveType}
                            medium={medium}
                        />
                    </div>
                    {simulationMode !== 'COMPARE' && (
                        <WavelengthFrequencyChart
                            text={text}
                            waveSpeed={waveSpeed}
                            frequency={activeWave.frequency}
                            color={activeWave.color}
                        />
                    )}
                    <InfoPanel text={text} />
                </div>
            </main>
        </div>
    );
};

export default App;