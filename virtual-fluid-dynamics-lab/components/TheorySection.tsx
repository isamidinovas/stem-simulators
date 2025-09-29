import React from 'react';

interface TheorySectionProps {
    t: (key: string) => string;
    titleKey: string;
    contentKeys: string[];
}

export const TheorySection: React.FC<TheorySectionProps> = ({ t, titleKey, contentKeys }) => {
    return (
        <div className="w-full mt-8 bg-slate-50 p-6 rounded-lg shadow-inner border border-slate-200">
            <h2 className="text-xl font-bold text-sky-700 mb-4">{t(titleKey)}</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-justify">
                {contentKeys.map(key => (
                     <p key={key} dangerouslySetInnerHTML={{ __html: t(key) }} />
                ))}
            </div>
        </div>
    );
};
