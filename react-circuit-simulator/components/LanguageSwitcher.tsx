import React from 'react';
import { useTranslation } from '../LanguageContext';

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useTranslation();

    const buttonClasses = (lang: 'ky' | 'ru') => 
        `px-4 py-2 rounded-lg text-base font-bold transition-colors w-full ${
            language === lang 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
        }`;

    return (
        <div className="flex justify-center space-x-4">
            <button onClick={() => setLanguage('ky')} className={buttonClasses('ky')}>
                KG
            </button>
            <button onClick={() => setLanguage('ru')} className={buttonClasses('ru')}>
                RU
            </button>
        </div>
    );
};

export default LanguageSwitcher;