import React from 'react';
import { COMPONENT_DEFINITIONS, TOOLBAR_COMPONENTS } from '../constants';
import { ComponentType } from '../types';
import { useTranslation } from '../LanguageContext';

interface ToolbarProps {
  onSimulateToggle: () => void;
  isSimulating: boolean;
  onClear: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  currentWireColor: string;
  onSetWireColor: (color: string) => void;
}

const WIRE_COLORS = ['#dc2626', '#22c55e', '#eab308', '#3b82f6', '#111827'];


const Toolbar: React.FC<ToolbarProps> = ({ onSimulateToggle, isSimulating, onClear, onUndo, onRedo, canUndo, canRedo, currentWireColor, onSetWireColor }) => {
  const { t } = useTranslation();
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, componentType: ComponentType) => {
    e.dataTransfer.setData('application/reactflow', componentType);
    e.dataTransfer.effectAllowed = 'move';
  };

  const baseButtonClass = "px-3 py-2 rounded-md font-semibold flex items-center justify-center text-sm transition-all duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 shadow-md";
  const controlButtonClass = "bg-gray-700 text-gray-200 hover:bg-gray-600 active:bg-gray-500 focus:ring-blue-400";

  return (
    <header className="h-20 bg-gray-800 border-b border-gray-700 flex items-center px-4 space-x-2">
        <button onClick={onSimulateToggle} className={`${baseButtonClass} min-w-[90px] ${isSimulating ? 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-400' : 'bg-green-500 hover:bg-green-600 text-white focus:ring-green-300'}`}>
            {isSimulating ? t('toolbar.stop') : t('toolbar.start')}
        </button>
        <button onClick={onClear} className={`${baseButtonClass} ${controlButtonClass}`}>
            <span className="mr-2 text-red-400 text-lg"></span> {t('toolbar.clear')}
        </button>
        
        <div className="flex items-center space-x-1 bg-gray-900/50 p-1 rounded-lg ml-2">
            <button onClick={onUndo} disabled={!canUndo} className={`${baseButtonClass} ${controlButtonClass} shadow-none bg-gray-700/80`} title={t('toolbar.undo')}>
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8a5 5 0 010 10H9" /></svg>
            </button>
            <button onClick={onRedo} disabled={!canRedo} className={`${baseButtonClass} ${controlButtonClass} shadow-none bg-gray-700/80`} title={t('toolbar.redo')}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 15l3-3m0 0l-3-3m3 3H8a5 5 0 000 10h3" /></svg>
            </button>
        </div>
        
        <div className="h-full border-l border-gray-600 mx-2"></div>

        {/* Wire Color Picker */}
        <div className="flex items-center space-x-2 bg-gray-700 p-1 rounded-md">
            {WIRE_COLORS.map(color => (
            <button
                key={color}
                onClick={() => onSetWireColor(color)}
                className={`w-6 h-6 rounded-full transition-transform duration-150 ${currentWireColor === color ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-white scale-110' : 'hover:scale-110'}`}
                style={{ backgroundColor: color }}
                aria-label={t('toolbar.wireColorLabel').replace('{color}', color)}
            />
            ))}
        </div>

        <div className="h-full border-l border-gray-600 mx-2"></div>
        <div className="flex items-center space-x-4 overflow-x-auto">
            {TOOLBAR_COMPONENTS.map(type => {
                const def = COMPONENT_DEFINITIONS[type];
                return (
                    <div
                        key={type}
                        className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-700/50 cursor-grab"
                        draggable
                        onDragStart={(e) => handleDragStart(e, type)}
                    >
                        <div>{def.toolbarIcon}</div>
                        <span className="text-sm mt-1">{t(`components.${def.nameKey}`)}</span>
                    </div>
                );
            })}
        </div>
    </header>
  );
};

export default Toolbar;