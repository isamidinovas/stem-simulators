import React from 'react';
import { SHORTCUTS } from '../constants';
import { Slide } from '../types';
import SlidePreview from './SlidePreview';
import { useTranslation } from '../LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

interface SidebarProps {
    slides: Slide[];
    activeSlideIndex: number;
    onAddSlide: () => void;
    onDuplicateSlide: () => void;
    onSelectSlide: (index: number) => void;
}


const Sidebar: React.FC<SidebarProps> = ({ slides, activeSlideIndex, onAddSlide, onDuplicateSlide, onSelectSlide }) => {
  const { t } = useTranslation();

  return (
    <div className="w-56 bg-gray-800 p-4 flex flex-col h-full border-r border-gray-700">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">{t('sidebar.slides')}</h2>
        <div className="bg-gray-700 rounded p-2 flex flex-col space-y-2 max-h-64 overflow-y-auto">
            {slides.map((slide, index) => (
                <div 
                    key={slide.id}
                    onClick={() => onSelectSlide(index)}
                    className={`w-full h-24 bg-gray-600 border-2 rounded flex items-center justify-center cursor-pointer flex-shrink-0 transition-all duration-200 overflow-hidden group relative ${activeSlideIndex === index ? 'border-orange-500 scale-105' : 'border-transparent hover:border-gray-500'}`}
                >
                    <SlidePreview slide={slide} />
                    <span className="absolute bottom-1 right-2 text-sm font-bold bg-black bg-opacity-50 px-1.5 py-0.5 rounded text-white">{index + 1}</span>
                </div>
            ))}
        </div>
        <div className="flex mt-2">
            <button onClick={onAddSlide} className="bg-gray-700 hover:bg-gray-600 p-2 rounded mr-2 flex-1" title={t('sidebar.addSlide')}>+</button>
            <button onClick={onDuplicateSlide} className="bg-gray-700 hover:bg-gray-600 p-2 rounded flex-1" title={t('sidebar.duplicateSlide')}>❐</button>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">{t('sidebar.shortcuts')}</h3>
        <ul className="space-y-2">
          {SHORTCUTS.map(({ key, actionKey }) => (
            <li key={actionKey} className="flex justify-between items-center text-base text-gray-400">
              <span>{t(`shortcuts.${actionKey}`)}</span>
              <kbd className="bg-gray-700 px-2 py-1 rounded-md text-sm">{key}</kbd>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        <LanguageSwitcher />
      </div>
    </div>
  );
};

export default Sidebar;