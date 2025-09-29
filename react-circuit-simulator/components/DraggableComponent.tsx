import React, { useState, useRef } from 'react';
import { CircuitComponent, ComponentType, Point, WiringState } from '../types';
// FIX: Merged imports from '../constants' into a single line.
import { COMPONENT_DEFINITIONS, SwitchIcon, BatteryIcon, LampIcon, ResistorIcon, MultimeterIcon, WattmeterIcon, OscilloscopeIcon, CurrentSourceIcon, getRotatedTerminalOffset } from '../constants';
import { useTranslation } from '../LanguageContext';

interface DraggableComponentProps {
  component: CircuitComponent;
  onMove: (id: string, position: Point) => void;
  onTerminalClick: (componentId: string, terminalId: string) => void;
  wiringState: WiringState;
  isSimulating: boolean;
  onToggleSwitch: (componentId: string) => void;
  onSelect: (id: string) => void;
  isSelected: boolean;
  onUpdateProperty: (id: string, prop: string, value: any) => void;
}

const DraggableComponent: React.FC<DraggableComponentProps> = ({ component, onMove, onTerminalClick, wiringState, isSimulating, onToggleSwitch, onSelect, isSelected, onUpdateProperty }) => {
  const [isDragging, setIsDragging] = useState(false);
  const offset = useRef({ x: 0, y: 0 });
  const { t } = useTranslation();

  const definition = COMPONENT_DEFINITIONS[component.type];
  const isSwitch = component.type === ComponentType.SWITCH;
  const canToggle = isSwitch && !isSimulating;
  const rotation = component.properties.rotation || 0;

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.terminal')) return;
    
    onSelect(component.id);
    
    if (canToggle) return;

    setIsDragging(true);
    offset.current = {
      x: e.clientX - component.position.x,
      y: e.clientY - component.position.y,
    };
    
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    onMove(component.id, {
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
  
  const handleTerminalClick = (e: React.MouseEvent, terminalId: string) => {
    e.stopPropagation();
    onTerminalClick(component.id, terminalId);
  }

  const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(component.id);
      if (canToggle) {
          onToggleSwitch(component.id);
      }
  }

  React.useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMove(e as unknown as React.MouseEvent);
      const handleGlobalMouseUp = () => handleMouseUp();
      
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleGlobalMouseMove);
        window.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isDragging, onMove]);

  const handleUpdate = (prop: string, value: any) => {
      onUpdateProperty(component.id, prop, value);
  };

  let componentIcon;
  if (isSwitch) {
    componentIcon = <SwitchIcon isOpen={!!component.properties.isOpen} />;
  } else if (component.type === ComponentType.LAMP) {
    componentIcon = <LampIcon brightness={isSimulating ? component.properties.brightness : 0} color={component.properties.color} />;
  } else if (component.type === ComponentType.BATTERY) {
    componentIcon = <BatteryIcon isSimulating={isSimulating} flipped={component.properties.flipped} />;
  } else if (component.type === ComponentType.RESISTOR) {
    componentIcon = <ResistorIcon resistance={component.properties.resistance} power={isSimulating ? component.properties.power : 0} />;
  } else if (component.type === ComponentType.MULTIMETER) {
    componentIcon = <MultimeterIcon properties={component.properties} onUpdate={handleUpdate} isSimulating={isSimulating} />;
  } else if (component.type === ComponentType.WATTMETER) {
    componentIcon = <WattmeterIcon properties={component.properties} onUpdate={handleUpdate} isSimulating={isSimulating} />;
  } else if (component.type === ComponentType.OSCILLOSCOPE) {
    componentIcon = <OscilloscopeIcon properties={component.properties} onUpdate={handleUpdate} />;
  } else if (component.type === ComponentType.CURRENT_SOURCE) {
    componentIcon = <CurrentSourceIcon isSimulating={isSimulating} />;
  }
  else {
    componentIcon = definition.icon;
  }

  const getComponentValueText = () => {
      const { properties } = component;
      
      if (component.type === ComponentType.MULTIMETER || component.type === ComponentType.WATTMETER || component.type === ComponentType.OSCILLOSCOPE) {
          return '';
      }

      if (isSimulating) {
        if (component.type === ComponentType.LAMP) return `${t('draggable.brightness')}: ${ (properties.brightness ?? 0).toFixed(2)}`;
      }

      if (properties.resistance !== undefined && !isSwitch) return `${properties.resistance}Ω`;
      if (properties.voltage !== undefined) return `${properties.voltage}V`;
      if (properties.current !== undefined) return `${properties.current * 1000}mA`;
      if (isSwitch) return component.properties.isOpen ? t('draggable.switchOpen') : t('draggable.switchClosed');
      return '';
  }


  return (
    <div
      className={`absolute p-1 border-2 rounded-lg transition-colors duration-150 ${isSelected ? 'border-blue-500 bg-blue-500/20' : 'border-transparent hover:border-blue-500/50'}`}
      style={{ 
        left: component.position.x, 
        top: component.position.y, 
        width: `${definition.width}px`, 
        height: `${definition.height}px`,
        transform: `rotate(${rotation}deg)`,
        transformOrigin: 'center center'
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className={`relative w-full h-full flex flex-col items-center justify-center ${canToggle ? 'cursor-pointer' : 'cursor-move'}`}>
        {componentIcon}
        <div className="text-lg font-mono font-bold text-gray-900" style={{ textShadow: '0 1px 2px rgba(255,255,255,0.8)' }}>
            {getComponentValueText()}
        </div>
      </div>
      {component.terminals.map(terminal => {
        let terminalClasses = "terminal absolute bg-gray-500 rounded-full border-2 border-gray-800 transition-all duration-150 z-10";
        let terminalSize = 16;
    
        if (wiringState.isWiring) {
          if (wiringState.startComponentId === component.id) {
            terminalClasses += wiringState.startTerminalId === terminal.id ? " terminal-wiring-start" : " terminal-wiring-disabled";
            if(wiringState.startTerminalId === terminal.id) terminalSize = 20;
          } else {
            terminalClasses += " terminal-wiring-target cursor-crosshair hover:bg-green-400";
            terminalSize = 20;
          }
        } else {
          terminalClasses += " hover:bg-green-500 cursor-crosshair";
        }
        
        const rotatedOffset = getRotatedTerminalOffset(terminal, 0, definition.width, definition.height);

        return (
            <div
                key={terminal.id}
                className={terminalClasses}
                style={{
                    width: `${terminalSize}px`,
                    height: `${terminalSize}px`,
                    left: rotatedOffset.x - (terminalSize / 2),
                    top: rotatedOffset.y - (terminalSize / 2),
                    // Counter-rotate the terminal itself if you want it to stay upright
                    // transform: `rotate(${-rotation}deg)` 
                }}
                onClick={(e) => handleTerminalClick(e, terminal.id)}
            />
        );
      })}
    </div>
  );
};

export default DraggableComponent;