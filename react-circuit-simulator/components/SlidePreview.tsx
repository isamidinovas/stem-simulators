import React from 'react';
import { Slide, Point, ComponentType } from '../types';
import { COMPONENT_DEFINITIONS } from '../constants';

interface SlidePreviewProps {
  slide: Slide;
}

const SlidePreview: React.FC<SlidePreviewProps> = ({ slide }) => {
    const { components, wires } = slide;

    const iconDimensions: Record<string, { w: number, h: number }> = {
        [ComponentType.BATTERY]: { w: 48, h: 24 },
        [ComponentType.RESISTOR]: { w: 48, h: 24 },
        [ComponentType.LAMP]: { w: 24, h: 24 },
        [ComponentType.GROUND]: { w: 24, h: 24 },
        [ComponentType.SWITCH]: { w: 48, h: 24 },
        [ComponentType.CURRENT_SOURCE]: { w: 48, h: 24 },
        [ComponentType.WATTMETER]: { w: 24, h: 24 },
        [ComponentType.MULTIMETER]: { w: 24, h: 24 },
        [ComponentType.OSCILLOSCOPE]: { w: 24, h: 24 },
    };

    const getTerminalPosition = (componentId: string, terminalId: string): Point => {
        const component = components.find(c => c.id === componentId);
        if (!component) return { x: 0, y: 0 };

        const dims = iconDimensions[component.type] || { w: 48, h: 24 };

        if (component.type === ComponentType.GROUND) {
            return { x: component.position.x + dims.w / 2, y: component.position.y };
        }
        
        if ([ComponentType.WATTMETER, ComponentType.MULTIMETER, ComponentType.OSCILLOSCOPE].includes(component.type)) {
             const termIndex = component.terminals.findIndex(t => t.id === terminalId);
             const termCount = component.terminals.length;
             const x = component.position.x + (dims.w / (termCount + 1)) * (termIndex + 1);
             return { x, y: component.position.y };
        }

        const isLeftTerminal = terminalId.includes('neg') || terminalId.includes('in');
        const x = isLeftTerminal ? component.position.x : component.position.x + dims.w;
        const y = component.position.y + dims.h / 2;
        
        return { x, y };
    };

    const pointsToString = (points: Point[]): string => {
        if (!points || points.length === 0) return '';
        return points.map(p => `${p.x},${p.y}`).join(' ');
    };

    const padding = 50;
    let viewBox = `0 0 800 800`;

    if (components.length > 0) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

        components.forEach(comp => {
            const dims = iconDimensions[comp.type] || { w: 48, h: 24 };
            minX = Math.min(minX, comp.position.x);
            minY = Math.min(minY, comp.position.y);
            maxX = Math.max(maxX, comp.position.x + dims.w);
            maxY = Math.max(maxY, comp.position.y + dims.h);
        });
        
        wires.forEach(wire => {
            const start = getTerminalPosition(wire.from.componentId, wire.from.terminalId);
            const end = getTerminalPosition(wire.to.componentId, wire.to.terminalId);
            [start, ...wire.points, end].forEach(p => {
                minX = Math.min(minX, p.x);
                minY = Math.min(minY, p.y);
                maxX = Math.max(maxX, p.x);
                maxY = Math.max(maxY, p.y);
            });
        });

        let width = maxX - minX;
        let height = maxY - minY;
        
        if (width < 100) {
            const centerX = minX + width / 2;
            width = 100;
            minX = centerX - 50;
        }
        if (height < 100) {
            const centerY = minY + height / 2;
            height = 100;
            minY = centerY - 50;
        }
        
        viewBox = `${minX - padding} ${minY - padding} ${width + padding * 2} ${height + padding * 2}`;
    }

    return (
        <svg
            className="w-full h-full bg-gray-600 rounded"
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
        >
            {wires.map(wire => {
                const start = getTerminalPosition(wire.from.componentId, wire.from.terminalId);
                const end = getTerminalPosition(wire.to.componentId, wire.to.terminalId);
                const allPoints = [start, ...wire.points, end]; 
                return (
                    <polyline
                        key={wire.id}
                        points={pointsToString(allPoints)}
                        stroke={wire.color}
                        strokeWidth="12"
                        fill="none"
                        strokeLinecap="round"
                    />
                );
            })}
            {components.map(comp => {
                const definition = COMPONENT_DEFINITIONS[comp.type];
                if (!definition) return null;
                const dims = iconDimensions[comp.type] || { w: 48, h: 24 };
                return (
                    <foreignObject
                        key={comp.id}
                        x={comp.position.x}
                        y={comp.position.y}
                        width={dims.w}
                        height={dims.h}
                    >
                        {/* @ts-ignore */}
                        <div xmlns="http://www.w3.org/1999/xhtml" style={{ margin: 0, padding: 0, backgroundColor: 'transparent', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           {definition.toolbarIcon}
                        </div>
                    </foreignObject>
                );
            })}
        </svg>
    );
};

export default SlidePreview;