import React from 'react';
import { LabState, Measurements, ObjectProperties } from '../types';

interface DisplayPanelProps {
  t: any;
  labState: LabState;
  measurements: Measurements;
  selectedObject: ObjectProperties;
}

const ResultRow: React.FC<{ label: string, value: string | number | null, unit: string }> = ({ label, value, unit }) => (
    <tr>
        <td className="py-3 px-4 font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/50">{label}</td>
        <td className="py-3 px-4 text-slate-800 dark:text-slate-200 text-right w-1/3">
            <span className="font-mono">{value ?? '...'}</span> {unit}
        </td>
    </tr>
);


const DisplayPanel: React.FC<DisplayPanelProps> = ({ t, labState, measurements, selectedObject }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-lg p-6 space-y-4 transition-colors duration-300">
      <h3 className="text-xl font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-2">{t.observationsHeader}</h3>
      <table className="w-full border-collapse">
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          <ResultRow label={t.obsMass} value={measurements.mass} unit="г" />
          <ResultRow label={t.obsInitialVolume} value={measurements.initialVolume} unit="мл" />
          <ResultRow label={t.obsFinalVolume} value={measurements.finalVolume} unit="мл" />
          <ResultRow label={t.obsSolidVolume} value={measurements.solidVolume} unit="мл (см³)" />
        </tbody>
      </table>
      <p className="text-sm text-slate-600 dark:text-slate-400 pt-2" dangerouslySetInnerHTML={{ __html: t.calcInstruction }}/>
      
      {labState === LabState.Immersed && (
        <div className="mt-4 p-4 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-600/50 rounded-lg text-center text-green-800 dark:text-green-200 font-bold result-pop-in">
          <p dangerouslySetInnerHTML={{ __html: t.getResultText(selectedObject.mass, selectedObject.volume, selectedObject.density.toFixed(2)) }} />
        </div>
      )}
    </div>
  );
};

export default DisplayPanel;
