// Fix: Create a functional Simulation component to replace the placeholder content.
import React, { useState, useEffect, useRef } from 'react';
import { LabState, ObjectKey, ObjectProperties } from '../types';
import { SIMULATION_CONSTANTS } from '../constants';

interface SimulationProps {
  labState: LabState;
  objectKey: ObjectKey;
  selectedObject: ObjectProperties;
  onMassMeasured: () => void;
  t: any;
}

const Simulation: React.FC<SimulationProps> = ({ labState, objectKey, selectedObject, onMassMeasured, t }) => {
  const [objectPos, setObjectPos] = useState(SIMULATION_CONSTANTS.INITIAL_OBJECT_POS);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (labState === LabState.Initial) {
      setObjectPos(SIMULATION_CONSTANTS.INITIAL_OBJECT_POS);
    }
  }, [labState, objectKey]);

  const getSVGPoint = (clientX: number, clientY: number) => {
    if (svgRef.current) {
      const pt = svgRef.current.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svgRef.current.getScreenCTM();
      if (ctm) {
        return pt.matrixTransform(ctm.inverse());
      }
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (labState !== LabState.Initial) return;

    const point = getSVGPoint(e.clientX, e.clientY);
    if (point) {
      setIsDragging(true);
      setDragOffset({
        x: point.x - objectPos.x,
        y: point.y - objectPos.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      e.preventDefault();
      const point = getSVGPoint(e.clientX, e.clientY);
      if (point) {
        setObjectPos({
          x: point.x - dragOffset.x,
          y: point.y - dragOffset.y,
        });
      }
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const dist = Math.sqrt(
      Math.pow(objectPos.x - SIMULATION_CONSTANTS.HOOK_POS.x, 2) +
        Math.pow(objectPos.y - SIMULATION_CONSTANTS.HOOK_POS.y, 2)
    );

    if (dist < SIMULATION_CONSTANTS.DROP_THRESHOLD) {
      onMassMeasured();
    } else {
      setObjectPos(SIMULATION_CONSTANTS.INITIAL_OBJECT_POS);
    }
  };

  const springStretch =
    labState === LabState.Initial ? 0 : selectedObject.mass * SIMULATION_CONSTANTS.SPRING_STRETCH_FACTOR;

  const initialWaterHeight = SIMULATION_CONSTANTS.INITIAL_WATER_VOLUME * SIMULATION_CONSTANTS.VOLUME_RISE_FACTOR;
  const waterRise =
    labState === LabState.Immersed ? selectedObject.volume * SIMULATION_CONSTANTS.VOLUME_RISE_FACTOR : 0;
  const finalWaterHeight = initialWaterHeight + waterRise;
  
  const beakerBottom = 440;
  const beakerX = 400;
  const beakerWidth = 140;

  let currentObjectPos = objectPos;
  let objectCursor = 'default';

  if (labState === LabState.Initial) {
    objectCursor = isDragging ? 'grabbing' : 'grab';
  } else if (labState === LabState.MassMeasured) {
    currentObjectPos = { x: SIMULATION_CONSTANTS.HOOK_POS.x, y: SIMULATION_CONSTANTS.HOOK_POS.y + springStretch };
  } else if (labState === LabState.Immersed) {
    currentObjectPos = { x: beakerX + beakerWidth / 2, y: beakerBottom - 50 }; // In the beaker
  }

  const hookY = SIMULATION_CONSTANTS.HOOK_POS.y + springStretch;
  const hookX = SIMULATION_CONSTANTS.HOOK_POS.x;
  
  const surfaceYOffset = finalWaterHeight - initialWaterHeight;
  const initialVolumeY = beakerBottom - initialWaterHeight;
  const finalVolumeY = beakerBottom - finalWaterHeight;

  return (
    <div className="bg-slate-200 dark:bg-slate-700/50 rounded-xl shadow-inner p-4 relative aspect-[4/3] touch-none">
      <svg
        ref={svgRef}
        viewBox="0 0 600 450"
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <text x="300" y="30" textAnchor="middle" fontSize="20" fontWeight="bold" className="fill-slate-700 dark:fill-slate-200">{t.simulationHeader}</text>
        
        {/* Spring Balance Stand */}
        <path d={`M ${hookX} 60 V 20 H ${hookX + 70} M ${hookX} 20 H ${hookX - 70}`} strokeWidth="5" stroke="#64748b" fill="none" />
        
        {/* Spring Balance */}
        <g>
          {/* Scale */}
          <rect x={hookX - 25} y="20" width="50" height="250" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" rx="4" />
          {[0, 50, 100, 150, 200, 250, 300].map(mass => {
            const y = 20 + mass * SIMULATION_CONSTANTS.SPRING_STRETCH_FACTOR;
            const isMajorTick = mass % 50 === 0;
            return (
              <g key={mass}>
                <line x1={hookX - 25} y1={y} x2={hookX - (isMajorTick ? 15 : 20)} y2={y} stroke="#475569" strokeWidth="1.5" />
                {isMajorTick && <text x={hookX - 30} y={y + 5} textAnchor="end" fontSize="13" className="fill-slate-600 dark:fill-slate-300 font-sans">{mass}</text>}
              </g>
            );
          })}
          
          {/* Spring & Hook */}
          <line x1={hookX} y1="20" x2={hookX} y2={hookY} stroke="#64748b" strokeWidth="2.5" strokeDasharray="5 2.5" style={{transition: 'y2 0.5s ease'}} />
          {isDragging && <circle cx={hookX} cy={SIMULATION_CONSTANTS.HOOK_POS.y} r={SIMULATION_CONSTANTS.DROP_THRESHOLD} fill="rgba(59, 130, 246, 0.2)" />}
          <path d={`M ${hookX} ${hookY} c -10 0 -15 9 -15 19 s5 19 15 19 s15-9 15-19 s-5-19 -15-19`} stroke="#64748b" strokeWidth="3.5" fill="none" style={{transition: 'transform 0.5s ease'}} transform-origin={`${hookX} ${hookY}`} />
          
          {/* Pointer */}
          <path d={`M ${hookX + 25} ${20 + springStretch} l 18 -8 v 16 z`} fill="#ef4444" style={{transition: 'transform 0.5s ease'}} transform={`translate(0, ${springStretch - (springStretch / SIMULATION_CONSTANTS.SPRING_STRETCH_FACTOR * SIMULATION_CONSTANTS.SPRING_STRETCH_FACTOR)})`} />
        </g>

        {/* Beaker */}
        <g>
          <path d={`M ${beakerX} 180 V ${beakerBottom} H ${beakerX + beakerWidth} V 180`} stroke="#94a3b8" strokeWidth="4" fill="none" />
          {/* Water */}
          <rect 
            x={beakerX + 4} 
            y={beakerBottom - finalWaterHeight} 
            width={beakerWidth - 8} 
            height={finalWaterHeight} 
            fill="#60a5fa" 
            fillOpacity="0.5"
            style={{ transition: 'y 0.8s ease-in-out, height 0.8s ease-in-out' }}
          />
           <g style={{ transition: 'transform 0.8s ease-in-out' }} transform={`translate(0, -${surfaceYOffset})`}>
            <path d={`M ${beakerX + 4} ${beakerBottom - initialWaterHeight} Q ${beakerX + beakerWidth/2} ${beakerBottom - initialWaterHeight - 8}, ${beakerX + beakerWidth - 4} ${beakerBottom - initialWaterHeight}`} stroke="#3b82f6" strokeWidth="3" fill="none"/>
          </g>
          
          {/* Markings */}
          {[100, 200, 300, 400, 500].map(vol => {
            const y = beakerBottom - vol * SIMULATION_CONSTANTS.VOLUME_RISE_FACTOR;
            return (
              <g key={vol}>
                <line x1={beakerX + beakerWidth - 20} y1={y} x2={beakerX + beakerWidth} y2={y} stroke="#94a3b8" strokeWidth="1.5" />
                <text x={beakerX + beakerWidth - 25} y={y + 4} textAnchor="end" fontSize="12" className="fill-slate-600 dark:fill-slate-300">{vol}</text>
              </g>
            )
          })}
        </g>
        
        {/* Object */}
        <g
          transform={`translate(${currentObjectPos.x}, ${currentObjectPos.y})`}
          onMouseDown={handleMouseDown}
          style={{ 
            cursor: objectCursor, 
            transition: isDragging ? 'none' : 'transform 0.8s cubic-bezier(0.45, 0, 0.55, 1)' 
          }}
          className="object-group"
        >
          <path d="M 0 0 l 20 -12 h 50 l 20 12 v 50 l -20 12 h -50 l -20 -12 z" 
                transform="translate(-45, -31)"
                fill={selectedObject.color} stroke={selectedObject.stroke} strokeWidth="2.5" />
          <path d="M 0 -31 v -12 a 7 7 0 0 1 14 0 v 12 z" transform="translate(-7, 0)" fill="none" stroke={selectedObject.stroke} strokeWidth="2.5" />
        </g>

        {/* V1 Indicator */}
        <g>
            <path d={`M ${beakerX} ${initialVolumeY} H ${beakerX - 20} l 5 -3 m -5 3 l 5 3`}
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <text x={beakerX - 25} y={initialVolumeY + 5}
              fill="#3b82f6"
              fontWeight="bold"
              fontSize="14"
              className="font-mono"
              textAnchor="end"
            >
              V₁
            </text>
        </g>

        {/* V2 Indicator */}
        {labState === LabState.Immersed && (
          <g className="fade-in">
            <path d={`M ${beakerX + beakerWidth} ${finalVolumeY} H ${beakerX + beakerWidth + 20} l -5 -3 m 5 3 l -5 3`}
              stroke="#10b981"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <text x={beakerX + beakerWidth + 25} y={finalVolumeY + 5}
              fill="#10b981"
              fontWeight="bold"
              fontSize="14"
              className="font-mono"
            >
              V₂
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default Simulation;