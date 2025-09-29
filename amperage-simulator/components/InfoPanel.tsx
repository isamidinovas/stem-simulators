import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

interface InfoPanelProps {
    t: (key: string) => string;
}

const AccordionItem: React.FC<{ title: string; isOpen: boolean; onToggle: () => void; children: React.ReactNode }> = ({ title, isOpen, onToggle, children }) => (
    <div className="border-b border-gray-700">
        <button
            onClick={onToggle}
            className="w-full flex justify-between items-center py-3 px-2 text-left text-lg font-semibold text-cyan-300 hover:bg-gray-800 transition-colors"
            aria-expanded={isOpen}
        >
            <span>{title}</span>
            <ChevronDownIcon className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
            <div className="p-4 text-gray-300 text-sm space-y-2 bg-gray-900/50">
                {children}
            </div>
        </div>
    </div>
);


const Formula: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="bg-gray-900 my-2 p-3 rounded-md text-center font-mono text-cyan-200 tracking-wider">
        {children}
    </div>
);

export const InfoPanel: React.FC<InfoPanelProps> = ({ t }) => {
    const [openSections, setOpenSections] = useState<string[]>([]);

    const toggleSection = (sectionKey: string) => {
        setOpenSections(prev =>
            prev.includes(sectionKey)
                ? prev.filter(key => key !== sectionKey)
                : [...prev, sectionKey]
        );
    };

    const sections = [
        {
            key: 'goal',
            titleKey: 'infoGoalTitle',
            content: (
                <p>
                    Цель этого симулятора — наглядно продемонстрировать зависимость мощности электрического тока от силы тока и напряжения в цепи. Вы можете исследовать, как меняется яркость лампы (ее мощность) при изменении ее характеристик или напряжения источника.
                </p>
            )
        },
        {
            key: 'theory',
            titleKey: 'infoTheoryTitle',
            content: (
                <>
                    <p>
                        Мощность электрического тока (P) — это физическая величина, равная скорости совершения работы электрическим током. Она показывает, какая работа совершается током за единицу времени. Мощность измеряется в Ваттах (Вт).
                    </p>
                    <Formula>P = V × I</Formula>
                    <p>
                        где V — напряжение (в Вольтах), а I — сила тока (в Амперах). Используя закон Ома (V = I × R), можно получить еще две формулы для мощности:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <Formula>P = I² × R</Formula>
                        <Formula>P = V² / R</Formula>
                    </div>
                </>
            )
        },
        {
            key: 'learningOutcomes',
            titleKey: 'infoLearningOutcomesTitle',
            content: (
                 <ul className="list-disc list-inside space-y-1">
                    <li>Понять взаимосвязь между мощностью, напряжением и силой тока.</li>
                    <li>Убедиться, что при постоянном напряжении лампочка большей номинальной мощности потребляет больший ток.</li>
                    <li>Наблюдать, как при увеличении напряжения на одной и той же нагрузке увеличивается ее мощность.</li>
                    <li>Исследовать разницу между последовательным и параллельным соединением.</li>
                </ul>
            )
        }
    ];

    return (
        <div className="mt-6">
             <div className="bg-gray-800 rounded-lg shadow-inner">
                {sections.map(section => (
                    <AccordionItem
                        key={section.key}
                        title={t(section.titleKey)}
                        isOpen={openSections.includes(section.key)}
                        onToggle={() => toggleSection(section.key)}
                    >
                        {section.content}
                    </AccordionItem>
                ))}
             </div>
        </div>
    );
};