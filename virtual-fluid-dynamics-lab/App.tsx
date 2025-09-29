
import React, { useState } from 'react';
import { LiquidLab } from './components/LiquidLab';
import { GasLab } from './components/GasLab';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLocalization } from './hooks/useLocalization';
import { Droplets, Wind } from 'lucide-react';

const App: React.FC = () => {
    const { lang, setLang, t } = useLocalization();
    const [activeTab, setActiveTab] = useState<'liquid' | 'gas'>('liquid');

    const TabButton: React.FC<{
        tabName: 'liquid' | 'gas';
        label: string;
        icon: React.ReactNode;
    }> = ({ tabName, label, icon }) => {
        const isActive = activeTab === tabName;
        return (
            <button
                onClick={() => setActiveTab(tabName)}
                // FIX: Corrected an invalid subtraction operation on strings inside the template literal.
                // The class strings for the active state were being subtracted instead of concatenated.
                // They have been combined into a single valid string.
                className={`flex-1 flex items-center justify-center gap-3 px-4 py-3 text-sm sm:text-base font-bold rounded-t-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 focus:ring-sky-500 ${
                    isActive
                        ? 'bg-white text-sky-600 shadow-inner'
                        : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                }`}
                role="tab"
                aria-selected={isActive}
            >
                {icon}
                {label}
            </button>
        );
    };

    return (
        <div className="bg-slate-100 min-h-screen text-slate-800 font-sans p-4 sm:p-6 lg:p-8">
            <main className="max-w-7xl mx-auto flex flex-col items-center">
                <LanguageSwitcher lang={lang} setLang={setLang} />
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 text-center mt-2 mb-6">
                    {t('mainHeader')}
                </h1>
                
                <div className="w-full flex" role="tablist">
                    <TabButton tabName="liquid" label={t('liquidLabTab')} icon={<Droplets size={20} />} />
                    <TabButton tabName="gas" label={t('gasLabTab')} icon={<Wind size={20} />} />
                </div>

                <div className="w-full bg-white p-4 sm:p-6 rounded-b-lg shadow-lg border-t-0 border border-slate-200">
                    {activeTab === 'liquid' && <LiquidLab t={t} />}
                    {activeTab === 'gas' && <GasLab t={t} />}
                </div>

            </main>
        </div>
    );
};

export default App;