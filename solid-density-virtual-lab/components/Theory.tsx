import React, { useState } from 'react';

interface TheoryProps {
  t: any;
}

const Formula: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`my-3 p-3 bg-slate-100 dark:bg-slate-900/50 rounded-md flex items-center justify-center text-center flex-wrap ${className}`}>
    {children}
  </div>
);

const Fraction: React.FC<{ numerator: React.ReactNode; denominator: React.ReactNode }> = ({ numerator, denominator }) => (
  <div className="inline-block align-middle text-center mx-2 font-serif italic">
    <div className="px-2 border-b-2 border-slate-800 dark:border-slate-300">{numerator}</div>
    <div className="px-2">{denominator}</div>
  </div>
);

const AccordionSection: React.FC<{ title: string; children: React.ReactNode; initialOpen?: boolean }> = ({ title, children, initialOpen = false }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    return (
        <div className="border-b border-slate-200 dark:border-slate-700">
            <h2>
                <button
                    type="button"
                    className="flex items-center justify-between w-full py-4 font-semibold text-left text-slate-600 dark:text-slate-300"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                >
                    <span className="text-xl">{title}</span>
                    <svg
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </h2>
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="pt-2 pb-6 space-y-3 text-slate-700 dark:text-slate-300">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};


const Theory: React.FC<TheoryProps> = ({ t }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl shadow-lg p-6 space-y-2 transition-colors duration-300">
      <AccordionSection title={t.goalHeader} initialOpen={true}>
        <p>{t.goalText}</p>
      </AccordionSection>
      
      <AccordionSection title={t.theoryHeader}>
          <p dangerouslySetInnerHTML={{ __html: t.theoryP1 }} />
          <p dangerouslySetInnerHTML={{ __html: t.theoryP2 }} />
          <p className="font-semibold italic">{t.theoryP3}</p>
          <Formula>
            {t.densityFormulaLabel}&nbsp;=&nbsp;
            <Fraction numerator={t.massFormulaLabel} denominator={t.volumeFormulaLabel} />
          </Formula>
          <p>{t.theoryP4}</p>
          <Formula>
            D&nbsp;=&nbsp;<Fraction numerator="M" denominator="V" />
          </Formula>
          <p dangerouslySetInnerHTML={{__html: t.theoryP5}}/>
          <p dangerouslySetInnerHTML={{__html: t.theoryP6}}/>
          <p dangerouslySetInnerHTML={{__html: t.theoryP7}}/>
          <p dangerouslySetInnerHTML={{__html: t.theoryP8}}/>
          <Formula>
              <span>{t.relDensityFormulaLabel}</span>&nbsp;=&nbsp;
              <Fraction numerator={t.substanceDensity} denominator={t.waterDensity} />
          </Formula>
          <p>{t.theoryP9}</p>
           <Formula className="text-sm">
              <span>{t.ironRelDensity}</span>&nbsp;=&nbsp;
              <Fraction numerator={t.ironDensity} denominator={t.waterDensity} />
              &nbsp;=&nbsp;
              <Fraction numerator={<span>7870 кг/м<sup>3</sup></span>} denominator={<span>1000 кг/м<sup>3</sup></span>} />
          </Formula>
          <p>{t.theoryP10}</p>
          <p>{t.theoryP11}</p>
           <Formula>
            <span dangerouslySetInnerHTML={{ __html: t.densityCalcFormula }} />
          </Formula>
          
          <h3 className="text-lg font-bold text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">{t.measuringVolumeHeader}</h3>
          <p>{t.theoryVolumeP1}</p>
          <p>{t.theoryVolumeP2}</p>
          <Formula>
            <span className="font-serif italic">{t.volumeDisplacementFormulaLabel}</span>&nbsp;=&nbsp;
            <span className="font-serif italic">{t.finalVolumeLabel}</span>&nbsp;-&nbsp;
            <span className="font-serif italic">{t.initialVolumeLabel}</span>
          </Formula>
          <Formula>
            <span className="font-serif italic">V&nbsp;=&nbsp;V₂&nbsp;-&nbsp;V₁</span>
          </Formula>

          <h3 className="text-lg font-bold text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">{t.springBalanceHeader}</h3>
          <p>{t.springBalanceText}</p>
      </AccordionSection>

       <AccordionSection title={t.learningOutcomesHeader}>
        <ul className="list-disc list-inside space-y-1">
            <li>{t.outcome1}</li>
            <li>{t.outcome2}</li>
        </ul>
      </AccordionSection>
    </div>
  );
};

export default Theory;