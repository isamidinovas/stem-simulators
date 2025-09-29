import React, { useState, useCallback, useMemo } from 'react';
import { Language, LabState, Measurements, ObjectKey } from './types';
import { translations, OBJECT_PROPERTIES, SIMULATION_CONSTANTS } from './constants';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import DisplayPanel from './components/DisplayPanel';
import Simulation from './components/Simulation';
import Theory from './components/Theory';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ky');
  const [objectKey, setObjectKey] = useState<ObjectKey>('aluminum');
  const [labState, setLabState] = useState<LabState>(LabState.Initial);
  
  const initialMeasurements: Measurements = {
    mass: null,
    initialVolume: SIMULATION_CONSTANTS.INITIAL_WATER_VOLUME,
    finalVolume: null,
    solidVolume: null,
  };

  const [measurements, setMeasurements] = useState<Measurements>(initialMeasurements);

  const selectedObject = useMemo(() => OBJECT_PROPERTIES[objectKey], [objectKey]);
  const t = useMemo(() => translations[language], [language]);

  const handleReset = useCallback(() => {
    setLabState(LabState.Initial);
    setMeasurements(initialMeasurements);
  }, []);

  const handleObjectChange = useCallback((newObjectKey: ObjectKey) => {
    setObjectKey(newObjectKey);
    handleReset();
  }, [handleReset]);

  const handleMassMeasured = useCallback(() => {
    if (labState === LabState.Initial) {
      setLabState(LabState.MassMeasured);
      setMeasurements(prev => ({ ...prev, mass: selectedObject.mass }));
    }
  }, [labState, selectedObject.mass]);
  
  const handleImmerse = useCallback(() => {
    if (labState === LabState.MassMeasured) {
      setLabState(LabState.Immersed);
      const finalVolume = SIMULATION_CONSTANTS.INITIAL_WATER_VOLUME + selectedObject.volume;
      setMeasurements(prev => ({
        ...prev,
        finalVolume: finalVolume,
        solidVolume: selectedObject.volume,
      }));
    }
  }, [labState, selectedObject.volume]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 md:p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-8 transition-colors duration-300">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          title={t.mainTitle}
        />
        <main className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <ControlPanel
              t={t}
              labState={labState}
              selectedObjectKey={objectKey}
              onObjectChange={handleObjectChange}
              onImmerse={handleImmerse}
              onReset={handleReset}
            />
            <DisplayPanel 
              t={t}
              labState={labState}
              measurements={measurements}
              selectedObject={selectedObject}
            />
          </div>
          <div className="lg:col-span-3 space-y-6">
            <Simulation
              labState={labState}
              objectKey={objectKey}
              selectedObject={selectedObject}
              onMassMeasured={handleMassMeasured}
              t={t}
            />
            <Theory t={t} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;