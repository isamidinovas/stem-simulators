
import React from 'react';

interface LanguageSwitcherProps {
    lang: 'ru' | 'ky';
    setLang: (lang: 'ru' | 'ky') => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ lang, setLang }) => {
    const commonClasses = "px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-slate-100";
    const activeClasses = "bg-sky-500 text-white shadow";
    const inactiveClasses = "bg-white text-slate-600 hover:bg-slate-200";

    return (
        <div className="flex p-1 space-x-1 bg-white rounded-full shadow-md border border-slate-200">
            <button
                onClick={() => setLang('ky')}
                className={`${commonClasses} ${lang === 'ky' ? activeClasses : inactiveClasses}`}
            >
                Кыргызча
            </button>
            <button
                onClick={() => setLang('ru')}
                className={`${commonClasses} ${lang === 'ru' ? activeClasses : inactiveClasses}`}
            >
                Русский
            </button>
        </div>
    );
};
