import React from 'react';
import { MathItem, LocalizedString, FormulaGroup } from '../types';

interface FormulaViewerProps {
  item: MathItem;
  language: keyof LocalizedString;
}

const FormulaViewer: React.FC<FormulaViewerProps> = ({ item, language }) => {
  if (!item.formulaGroups) {
    return null;
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 max-w-4xl mx-auto">
      <div className="space-y-10">
        {item.formulaGroups.map((group: FormulaGroup) => (
          <section key={group.title[language]}>
            <h3 className="text-2xl font-bold text-slate-800 border-b-2 border-sky-500 pb-2 mb-6">
              {group.title[language]}
            </h3>
            <dl className="space-y-6">
              {group.formulas.map(formula => (
                <div key={formula.name[language]} className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                  <dt className="font-semibold text-slate-700 text-md">
                    {formula.name[language]}
                  </dt>
                  <dd className="md:col-span-2 p-3 bg-slate-100 rounded-md font-mono text-slate-800 text-base text-left">
                    {formula.formula[language]}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
};

export default FormulaViewer;