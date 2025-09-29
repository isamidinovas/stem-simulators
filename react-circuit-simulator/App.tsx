import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import CircuitBoard from './components/CircuitBoard';
import SettingsPanel from './components/SettingsPanel';
import { useCircuitState } from './hooks/useCircuitState';
import { ComponentType } from './types';

const App: React.FC = () => {
  const circuitState = useCircuitState();
  const { 
    undo, redo, deleteSelectedElement, selectedElement, 
    components, updateComponentProperty, selectElement,
    slides, activeSlideIndex, addSlide, duplicateSlide, selectSlide
  } = circuitState;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const metaKey = isMac ? e.metaKey : e.ctrlKey;

      if (metaKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      } else if (!isMac && e.ctrlKey && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const activeEl = document.activeElement;
        if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'SELECT')) {
            return; // Do not delete if user is editing text
        }
        e.preventDefault();
        deleteSelectedElement();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [undo, redo, deleteSelectedElement]);

  const selectedComponent = selectedElement?.type === 'component' 
    ? components.find(c => c.id === selectedElement.id) 
    : undefined;
  const isInstrument = selectedComponent && [ComponentType.OSCILLOSCOPE, ComponentType.MULTIMETER, ComponentType.WATTMETER].includes(selectedComponent.type);

  return (
    <div className="flex h-screen w-screen bg-gray-900 text-white font-sans overflow-hidden">
      <Sidebar 
        slides={slides}
        activeSlideIndex={activeSlideIndex}
        onAddSlide={addSlide}
        onDuplicateSlide={duplicateSlide}
        onSelectSlide={selectSlide}
      />
      <div className="flex flex-col flex-1 h-screen">
        <Toolbar 
          onSimulateToggle={circuitState.toggleSimulation} 
          isSimulating={circuitState.isSimulating} 
          onClear={circuitState.clearBoard}
          onUndo={circuitState.undo}
          onRedo={circuitState.redo}
          canUndo={circuitState.canUndo}
          canRedo={circuitState.canRedo}
          currentWireColor={circuitState.currentWireColor}
          onSetWireColor={circuitState.setWireColor}
        />
        <main className="flex-1 relative bg-[#2a2a2a]">
            <CircuitBoard {...circuitState} />
           {selectedComponent && !isInstrument && (
                <SettingsPanel
                    key={selectedComponent.id}
                    component={selectedComponent}
                    onUpdate={updateComponentProperty}
                    onClose={() => selectElement(null, null)}
                />
            )}
        </main>
      </div>
    </div>
  );
};

export default App;