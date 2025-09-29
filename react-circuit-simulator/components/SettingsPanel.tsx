import React, { useState, useRef, useEffect } from 'react';
import { CircuitComponent, ComponentType } from '../types';
import { COMPONENT_DEFINITIONS } from '../constants';
import { useTranslation } from '../LanguageContext';

interface SettingsPanelProps {
  component: CircuitComponent;
  onUpdate: (id: string, prop: string, value: any) => void;
  onClose: () => void;
}

const PropDisplay: React.FC<{ label: string; value: string; unit: string; formula?: string }> = ({ label, value, unit, formula }) => (
    <div className="bg-[#47566b] p-2 rounded-md flex justify-between items-center text-sm mb-2">
        <span className="font-semibold text-gray-300">{label}</span>
        <div className="text-right">
            <span className="font-mono text-white text-base">{value} {unit}</span>
            {formula && <span className="text-xs text-gray-400 block">{formula}</span>}
        </div>
    </div>
);

const CheckboxControl: React.FC<{ label: string; checked: boolean; onChange: (checked: boolean) => void }> = ({ label, checked, onChange }) => (
    <div className="bg-[#47566b] p-2 rounded-md flex items-center mb-2">
        <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
        />
        <label className="ml-2 text-sm font-medium text-gray-200">{label}</label>
    </div>
);

// ==== Component-Specific Panels ====

const LampSettings: React.FC<Omit<SettingsPanelProps, 'onClose'>> = ({ component, onUpdate }) => {
    const { t } = useTranslation();
    const { maxVoltage = 3, watts = 2, color = '#ffff00' } = component.properties;
    const resistance = ((maxVoltage ** 2) / watts).toFixed(2);
    const maxAmp = watts > 0 && maxVoltage > 0 ? ((watts / maxVoltage) * 1000).toFixed(2) : '0.00';

    return (
        <>
            <div className="grid grid-cols-3 gap-2 mb-2">
                <div className="col-span-2">
                    <label className="text-xs text-gray-400">{t('settings.lamp.maxVoltage')}</label>
                    <input type="number" value={maxVoltage} onChange={e => onUpdate(component.id, 'maxVoltage', parseFloat(e.target.value))} className="w-full bg-[#47566b] p-1 rounded-md text-white" />
                </div>
                <div>
                    <label className="text-xs text-gray-400">{t('settings.lamp.watts')}</label>
                    <input type="number" value={watts} onChange={e => onUpdate(component.id, 'watts', parseFloat(e.target.value))} className="w-full bg-[#47566b] p-1 rounded-md text-white" />
                </div>
                <div className="col-span-1">
                     <label className="text-xs text-gray-400">{t('settings.lamp.color')}</label>
                     <input type="color" value={color} onChange={e => onUpdate(component.id, 'color', e.target.value)} className="w-full h-8 bg-[#47566b] rounded-md p-0 border-none" />
                </div>
            </div>
            <PropDisplay label={t('settings.lamp.resistance')} value={resistance} unit="Ω" formula="[ V² / W ]" />
            <PropDisplay label={t('settings.lamp.maxAmps')} value={maxAmp} unit="mA" formula="[ P / V ]" />
        </>
    );
};

const BatterySettings: React.FC<Omit<SettingsPanelProps, 'onClose'>> = ({ component, onUpdate }) => {
    const { t } = useTranslation();
    const { voltage = 9, simulateDischarge = false, flipped = false } = component.properties;
    return (
        <>
            <div className="bg-[#47566b] p-2 rounded-md mb-2">
                <label className="text-sm font-medium text-gray-300">{t('settings.battery.voltage')}</label>
                <div className="flex items-center space-x-2">
                    <input type="range" min="0" max="100" step="1" value={voltage} onChange={e => onUpdate(component.id, 'voltage', parseFloat(e.target.value))} className="w-full" />
                    <input type="number" value={voltage} onChange={e => onUpdate(component.id, 'voltage', parseFloat(e.target.value))} className="w-20 bg-[#3c4a5f] p-1 rounded-md text-white" />
                </div>
            </div>
            <CheckboxControl label={t('settings.battery.simulateDischarge')} checked={simulateDischarge} onChange={val => onUpdate(component.id, 'simulateDischarge', val)} />
            <CheckboxControl label={t('settings.battery.flip')} checked={flipped} onChange={val => onUpdate(component.id, 'flipped', val)} />
        </>
    )
}

const CurrentSourceSettings: React.FC<Omit<SettingsPanelProps, 'onClose'>> = ({ component, onUpdate }) => {
    const { t } = useTranslation();
    const { current = 0.01, flipped = false } = component.properties;
    return (
         <>
            <div className="bg-[#47566b] p-2 rounded-md mb-2">
                <label className="text-sm font-medium text-gray-300">{t('settings.currentSource.current')}</label>
                <input type="number" step="0.001" value={current} onChange={e => onUpdate(component.id, 'current', parseFloat(e.target.value))} className="w-full bg-[#3c4a5f] p-1 rounded-md text-white mt-1" />
            </div>
            <CheckboxControl label={t('settings.currentSource.flip')} checked={flipped} onChange={val => onUpdate(component.id, 'flipped', val)} />
        </>
    )
}

const ResistorSettings: React.FC<Omit<SettingsPanelProps, 'onClose'>> = ({ component, onUpdate }) => {
    const { t } = useTranslation();
    return (
        <div className="bg-[#47566b] p-2 rounded-md mb-2">
            <label className="text-sm font-medium text-gray-300">{t('settings.resistor.resistance')}</label>
            <input 
                type="number" 
                step="100"
                min="0"
                value={component.properties.resistance} 
                onChange={e => onUpdate(component.id, 'resistance', parseFloat(e.target.value))} 
                className="w-full bg-[#3c4a5f] p-1 rounded-md text-white mt-1" 
            />
        </div>
    )
}

const renderSpecificSettings = (component: CircuitComponent, onUpdate: (id: string, prop: string, value: any) => void) => {
    switch (component.type) {
        case ComponentType.LAMP:
            return <LampSettings component={component} onUpdate={onUpdate} />;
        case ComponentType.BATTERY:
            return <BatterySettings component={component} onUpdate={onUpdate} />;
        case ComponentType.CURRENT_SOURCE:
            return <CurrentSourceSettings component={component} onUpdate={onUpdate} />;
        case ComponentType.RESISTOR:
             return <ResistorSettings component={component} onUpdate={onUpdate} />;
        default:
            return null;
    }
};

const SettingsPanel: React.FC<SettingsPanelProps> = ({ component, onUpdate, onClose }) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: -1000, y: -1000 });
    const { t } = useTranslation();

    useEffect(() => {
        if (component && panelRef.current) {
            const definition = COMPONENT_DEFINITIONS[component.type];
            const componentWidth = definition ? definition.width : 150; 
            
            const panelRect = panelRef.current.getBoundingClientRect();
            const panelWidth = panelRect.width;
            
            const buffer = 10; 

            let idealX = component.position.x + componentWidth + buffer;
            let idealY = component.position.y;

            if (idealX + panelWidth > window.innerWidth - buffer) {
                idealX = component.position.x - panelWidth - buffer;
            }
            
            if (idealX < buffer) {
                idealX = buffer;
            }

            if (idealY + panelRect.height > window.innerHeight - buffer) {
                idealY = window.innerHeight - panelRect.height - buffer;
            }

            if (idealY < buffer) {
                idealY = buffer;
            }

            setPosition({ x: idealX, y: idealY });
        }
    }, [component]);

    const getTitle = () => {
        const name = t(`components.${COMPONENT_DEFINITIONS[component.type]?.nameKey || component.type}`);
        return t('settings.propertiesTitle').replace('{name}', name);
    }
    
    const specificSettings = renderSpecificSettings(component, onUpdate);
    const visibilityClass = position.x === -1000 ? 'opacity-0' : 'opacity-100';
    const rotationOptions = [0, 90, 180, 270];
    const currentRotation = component.properties.rotation || 0;

    return (
        <div
            ref={panelRef}
            className={`absolute bg-[#3c4a5f] border border-gray-900/50 rounded-lg shadow-2xl text-white z-10 transition-opacity duration-150 ${visibilityClass}`}
            style={{ left: position.x, top: position.y, cursor: 'default' }}
        >
            <div
                className="bg-[#2a3442] p-2 flex justify-between items-center rounded-t-lg"
            >
                <h3 className="text-base font-bold">{getTitle()}</h3>
                <button
                    onClick={onClose}
                    className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-black font-bold hover:bg-red-500 hover:text-white transition-colors"
                    aria-label={t('settings.close')}
                >
                    &times;
                </button>
            </div>
            <div className={'p-3 w-64'}>
              {specificSettings}
              {specificSettings && <div className="my-3 border-t border-gray-600" />}

                <div className="bg-[#47566b] p-2 rounded-md">
                    <label className="text-sm font-medium text-gray-300 mb-2 block">
                        {t('settings.general.rotation')}
                    </label>
                    <div className="flex w-full rounded-md shadow-sm" role="group">
                        {rotationOptions.map((angle, index) => (
                            <button
                                key={angle}
                                type="button"
                                onClick={() => onUpdate(component.id, 'rotation', angle)}
                                className={`flex-1 px-3 py-1.5 text-sm font-medium transition-colors
                                    ${index === 0 ? 'rounded-l-md' : ''}
                                    ${index === rotationOptions.length - 1 ? 'rounded-r-md' : ''}
                                    ${currentRotation === angle 
                                        ? 'bg-blue-600 text-white z-10 ring-1 ring-blue-500' 
                                        : 'bg-[#3c4a5f] text-gray-300 hover:bg-gray-600'}
                                    border border-gray-500
                                    ${index > 0 ? '-ml-px' : ''}
                                    focus:z-10 focus:ring-2 focus:ring-blue-500 focus:outline-none`}
                            >
                                {angle}°
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;