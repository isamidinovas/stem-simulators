import React, { useState, useRef, useEffect } from 'react';
import { ChevronUpDownIcon } from '@heroicons/react/24/solid';

interface Option {
    value: string | number;
    label: string;
}

interface CustomSelectProps {
    options: Option[];
    value: string | number;
    onChange: (value: string | number) => void;
    className?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({ options, value, onChange, className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(option => option.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleOptionClick = (newValue: string | number) => {
        onChange(newValue);
        setIsOpen(false);
    };

    return (
        <div className={`relative ${className}`} ref={selectRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="bg-gray-800 border border-gray-600 rounded-md px-2 py-1 w-full text-left flex justify-between items-center"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span>{selectedOption ? selectedOption.label : '...'}</span>
                <ChevronUpDownIcon className="h-5 w-5 text-gray-400" />
            </button>

            {isOpen && (
                <ul
                    className="absolute z-10 mt-1 w-full bg-gray-800 border border-gray-600 rounded-md shadow-lg max-h-60 overflow-auto focus:outline-none"
                    role="listbox"
                >
                    {options.map(option => (
                        <li
                            key={option.value}
                            onClick={() => handleOptionClick(option.value)}
                            className={`cursor-pointer select-none relative py-2 px-3 hover:bg-cyan-600 ${option.value === value ? 'bg-cyan-700' : ''}`}
                            role="option"
                            aria-selected={option.value === value}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
