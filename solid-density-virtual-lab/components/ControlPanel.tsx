import React from 'react';
import { LabState, ObjectKey } from '../types';
import { OBJECT_PROPERTIES } from '../constants';

interface ControlPanelProps {
  t: any;
  labState: LabState;
  selectedObjectKey: ObjectKey;
  onObjectChange: (key: ObjectKey) => void;
  onImmerse: () => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ t, labState, selectedObjectKey, onObjectChange, onImmerse, onReset }) => {
  
  const getInstruction = () => {
    switch(labState) {
      case LabState.Initial: return t.instructionInitial;
      case LabState.MassMeasured: return t.instructionMassMeasured;
      case LabState.Immersed: return t.instructionImmersed;
      default: return '';
    }
  };

  const currentLangKey = t.pageTitle.includes('Определения') ? 'ru' : 'ky';

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-lg p-6 space-y-4 transition-colors duration-300">
      <h3 className="text-xl font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-2">{t.controlsHeader}</h3>
      
      <div>
        <h4 className="font-semibold text-slate-700 dark:text-slate-200 mb-2">{t.selectObjectHeader}</h4>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {(Object.keys(OBJECT_PROPERTIES) as ObjectKey[]).map(key => (
            <label key={key} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="object"
                value={key}
                checked={selectedObjectKey === key}
                onChange={() => onObjectChange(key)}
                disabled={labState !== LabState.Initial}
                className="form-radio h-4 w-4 text-blue-600 bg-slate-100 dark:bg-slate-600 border-slate-300 dark:border-slate-500 focus:ring-blue-500 disabled:opacity-50"
              />
              <span className="text-slate-700 dark:text-slate-300">{OBJECT_PROPERTIES[key].name[currentLangKey]}</span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-400 dark:border-blue-500 text-blue-800 dark:text-blue-200 p-3 rounded-r-lg">
        <p dangerouslySetInnerHTML={{ __html: getInstruction() }} />
      </div>

      <div className="flex items-center space-x-4 pt-2">
        <button
          onClick={onImmerse}
          disabled={labState !== LabState.MassMeasured}
          className="px-5 py-2.5 font-medium bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all duration-200 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {t.immerseBtn}
        </button>
        <button
          onClick={onReset}
          className="px-5 py-2.5 font-medium bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition-all duration-200"
        >
          {t.resetBtn}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
