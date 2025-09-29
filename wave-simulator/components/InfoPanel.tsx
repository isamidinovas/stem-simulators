
import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';

interface InfoPanelProps {
    text: { [key: string]: any };
}

const AccordionSection: React.FC<{ title: string; children: React.ReactNode; isOpen: boolean; onToggle: () => void; }> = ({ title, children, isOpen, onToggle }) => (
    <div className="border-b border-gray-700 last:border-b-0">
        <h2>
            <button
                type="button"
                className="flex items-center justify-between w-full p-5 font-medium text-left text-gray-300 hover:bg-gray-700/50"
                onClick={onToggle}
            >
                <span>{title}</span>
                <ChevronDownIcon className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
        </h2>
        <div className={`p-5 border-t-0 border-gray-700 ${isOpen ? '' : 'hidden'}`}>
            <div className="prose prose-invert max-w-none text-gray-400">
                {children}
            </div>
        </div>
    </div>
);


export const InfoPanel: React.FC<InfoPanelProps> = ({ text }) => {
    const [openSection, setOpenSection] = useState<string>('goal');
    
    const handleToggle = (section: string) => {
        setOpenSection(prev => prev === section ? '' : section);
    };
    
    return (
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
            <AccordionSection title={text.goalHeader} isOpen={openSection === 'goal'} onToggle={() => handleToggle('goal')}>
                <p>{text.goalText}</p>
            </AccordionSection>
            <AccordionSection title={text.theoryHeader} isOpen={openSection === 'theory'} onToggle={() => handleToggle('theory')}>
                 <p>{text.theoryP1}</p>
                 <ul className="list-disc pl-5 space-y-2">
                    <li><b>{text.theoryFreq}</b> Количество полных колебаний в секунду (Гц).</li>
                    <li><b>{text.theoryAmp}</b> Максимальное смещение от положения равновесия.</li>
                    <li><b>{text.theorySpeed}</b> Скорость распространения волны в среде.</li>
                    <li><b>{text.theoryWavelength}</b> Расстояние между двумя одинаковыми точками волны.</li>
                </ul>
                <p>{text.theoryP2}</p>
                <div className="bg-gray-700/50 p-3 my-4 rounded-md text-center font-mono text-cyan-400">
                    {text.formulaLabel}
                </div>
            </AccordionSection>
            <AccordionSection title={text.realWorldHeader} isOpen={openSection === 'realWorld'} onToggle={() => handleToggle('realWorld')}>
                <dl>
                    {Object.entries(text.realWorldContent).map(([key, value]) => (
                        <div key={key} className="mb-4">
                            <dt className="font-semibold text-cyan-400">{key}</dt>
                            <dd className="pl-4 border-l-2 border-gray-600 mt-1">{value as string}</dd>
                        </div>
                    ))}
                </dl>
            </AccordionSection>
            <AccordionSection title={text.learningOutcomesHeader} isOpen={openSection === 'learningOutcomes'} onToggle={() => handleToggle('learningOutcomes')}>
                <ul className="list-disc pl-5 space-y-2">
                    {text.learningOutcomesContent.map((item: string, index: number) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </AccordionSection>
        </div>
    );
};