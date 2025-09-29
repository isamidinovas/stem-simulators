import React from 'react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, title }) => {
  return (
    <header className="relative pb-4 border-b-2 border-slate-200 dark:border-slate-700">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-slate-700 dark:text-slate-200">
        {title}
      </h1>
      <div className="absolute top-0 right-0">
        {/* Language Toggle Switch */}
        <div className="relative flex w-24 items-center rounded-full bg-slate-200 p-1 dark:bg-slate-700" role="radiogroup" aria-label="Language selection">
          {/* Sliding background */}
          <div
            className={`absolute h-8 w-1/2 rounded-full bg-cyan-500 shadow-md transition-transform duration-300 ease-in-out ${
              language === 'ky' ? 'translate-x-0' : 'translate-x-full'
            }`}
            aria-hidden="true"
          />

          {/* Kyrgyz Option */}
          <button
            type="button"
            role="radio"
            aria-checked={language === 'ky'}
            onClick={() => onLanguageChange('ky')}
            className="relative z-10 flex h-8 w-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-slate-200 dark:focus-visible:ring-offset-slate-700"
            aria-label="Кыргызча"
          >
            <span className={`text-sm font-bold transition-colors duration-300 ${
              language === 'ky' ? 'text-white' : 'text-slate-700 dark:text-slate-300'
            }`}>
              Кыр
            </span>
          </button>

          {/* Russian Option */}
          <button
            type="button"
            role="radio"
            aria-checked={language === 'ru'}
            onClick={() => onLanguageChange('ru')}
            className="relative z-10 flex h-8 w-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-slate-200 dark:focus-visible:ring-offset-slate-700"
            aria-label="Русский"
          >
            <span className={`text-sm font-bold transition-colors duration-300 ${
              language === 'ru' ? 'text-white' : 'text-slate-700 dark:text-slate-300'
            }`}>
              Рус
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
