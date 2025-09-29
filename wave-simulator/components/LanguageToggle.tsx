
import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
    lang: Language;
    setLang: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ lang, setLang }) => {
    return (
        <div className="flex items-center bg-gray-700 rounded-full p-1">
            <button 
                onClick={() => setLang('ky')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${lang === 'ky' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
            >
                Кыp
            </button>
            <button 
                onClick={() => setLang('ru')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${lang === 'ru' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
            >
                Рус
            </button>
        </div>
    );
};