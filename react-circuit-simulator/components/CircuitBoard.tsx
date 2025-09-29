import React, { useRef, useCallback } from 'react';
import { CircuitComponent, ComponentType, Point, Wire, WiringState } from '../types';
import DraggableComponent from './DraggableComponent';
import { UseCircuitStateReturn } from '../hooks/useCircuitState';
import { useTranslation } from '../LanguageContext';

type CircuitBoardProps = UseCircuitStateReturn;

const CircuitBoard: React.FC<CircuitBoardProps> = ({
  components,
  wires,
  wiringState,
  isSimulating,
  addComponent,
  moveComponent,
  updateComponentProperty,
  startWiring,
  handleWiringMouseMove,
  finishWiring,
  cancelWiring,
  toggleSwitch,
  selectElement,
  selectedElement,
  addWiringPoint,
  currentWireColor,
}) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const getBoardCoordinates = useCallback((e: React.MouseEvent): Point => {
    if (!boardRef.current) return { x: 0, y: 0 };
    const rect = boardRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('application/reactflow') as ComponentType;
    if (type && boardRef.current) {
        const position = getBoardCoordinates(e as unknown as React.MouseEvent);
        addComponent(type, position);
    }
  }, [addComponent, getBoardCoordinates]);
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleBoardMouseMove = (e: React.MouseEvent) => {
    if (wiringState.isWiring) {
      handleWiringMouseMove(getBoardCoordinates(e));
    }
  };

  const handleBoardClick = (e: React.MouseEvent) => {
    if (wiringState.isWiring) {
      addWiringPoint(getBoardCoordinates(e));
    } else {
      selectElement(null, null);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    if (wiringState.isWiring) {
      e.preventDefault();
      cancelWiring();
    }
  };

  const getTerminalPosition = (componentId: string, terminalId: string): Point => {
    const component = components.find(c => c.id === componentId);
    if (!component) return { x: 0, y: 0 };
    const terminal = component.terminals.find(t => t.id === terminalId);
    if (!terminal) return { x: 0, y: 0 };
    return {
        x: component.position.x + terminal.offset.x,
        y: component.position.y + terminal.offset.y
    };
  };

  const pointsToString = (points: Point[]): string => {
    if (!points || points.length === 0) return '';
    return points.map(p => `${p.x},${p.y}`).join(' ');
  };


  return (
    <div
      ref={boardRef}
      className="w-full h-full relative overflow-hidden circuit-board"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onMouseMove={handleBoardMouseMove}
      onClick={handleBoardClick}
      onContextMenu={handleContextMenu}
    >
      {components.map(comp => (
        <DraggableComponent
          key={comp.id}
          component={comp}
          onMove={moveComponent}
          onTerminalClick={wiringState.isWiring ? finishWiring : startWiring}
          wiringState={wiringState}
          isSimulating={isSimulating}
          onToggleSwitch={toggleSwitch}
          onSelect={(id) => selectElement(id, 'component')}
          isSelected={comp.id === selectedElement?.id && selectedElement?.type === 'component'}
          onUpdateProperty={updateComponentProperty}
        />
      ))}

      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {wires.map(wire => {
          const start = getTerminalPosition(wire.from.componentId, wire.from.terminalId);
          const end = getTerminalPosition(wire.to.componentId, wire.to.terminalId);
          const allPoints = [start, ...wire.points, end];
          const isSelected = selectedElement?.type === 'wire' && selectedElement.id === wire.id;
          return (
            <g key={wire.id} onClick={(e) => { e.stopPropagation(); selectElement(wire.id, 'wire'); }} className="cursor-pointer" style={{ pointerEvents: 'auto' }}>
              <polyline
                points={pointsToString(allPoints)}
                stroke="transparent"
                strokeWidth="15"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline 
                  className={`${isSimulating ? 'wire-animated' : ''} ${isSelected ? 'wire-selected' : ''}`}
                  points={pointsToString(allPoints)} 
                  stroke={wire.color} 
                  strokeWidth="3" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  style={{ filter: 'url(#wire-shadow)', pointerEvents: 'none' }}
              />
            </g>
          );
        })}
        {wiringState.isWiring && wiringState.startPoint && wiringState.endPoint && (
           <polyline 
                style={{ pointerEvents: 'none' }}
                points={pointsToString([wiringState.startPoint, ...wiringState.intermediatePoints, wiringState.endPoint])}
                stroke={currentWireColor} 
                strokeWidth="3" 
                fill="none" 
                strokeDasharray="6,4"
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
        )}
      </svg>
      {wiringState.isWiring && (
        <div className="absolute bottom-4 left-4 bg-gray-800 bg-opacity-80 text-white text-sm px-3 py-1.5 rounded-lg shadow-xl pointer-events-none">
          <p dangerouslySetInnerHTML={{ __html: t('circuitBoard.wiringHelp1').replace('тактаны басыңыз', '<span class="font-semibold">тактаны басыңыз</span>') }} />
          <p dangerouslySetInnerHTML={{ __html: t('circuitBoard.wiringHelp2').replace('оң баскычты', '<span class="font-semibold">оң баскычты</span>').replace('Esc', '<kbd class="bg-gray-900 px-1.5 py-0.5 rounded-md text-xs">Esc</kbd>') }} />
        </div>
      )}
    </div>
  );
};

export default CircuitBoard;