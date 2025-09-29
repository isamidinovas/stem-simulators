import { useState, useCallback, useEffect } from 'react';
import { CircuitComponent, ComponentType, Point, Wire, WiringState, Slide } from '../types';
import { COMPONENT_DEFINITIONS, getRotatedTerminalOffset } from '../constants';

type CircuitHistoryState = {
    slides: Slide[];
    activeSlideIndex: number;
}

export type UseCircuitStateReturn = {
  slides: Slide[];
  activeSlideIndex: number;
  components: CircuitComponent[];
  wires: Wire[];
  isSimulating: boolean;
  wiringState: WiringState;
  canUndo: boolean;
  canRedo: boolean;
  selectedElement: { id: string; type: 'component' | 'wire' } | null;
  currentWireColor: string;
  addComponent: (type: ComponentType, position: Point) => void;
  moveComponent: (id: string, position: Point) => void;
  updateComponentProperty: (componentId: string, property: string, value: any) => void;
  toggleSimulation: () => void;
  clearBoard: () => void;
  startWiring: (componentId: string, terminalId: string) => void;
  handleWiringMouseMove: (position: Point) => void;
  finishWiring: (componentId: string, terminalId: string) => void;
  cancelWiring: () => void;
  toggleSwitch: (componentId: string) => void;
  undo: () => void;
  redo: () => void;
  selectElement: (id: string | null, type: ('component' | 'wire') | null) => void;
  deleteSelectedElement: () => void;
  setWireColor: (color: string) => void;
  addWiringPoint: (point: Point) => void;
  addSlide: () => void;
  duplicateSlide: () => void;
  selectSlide: (index: number) => void;
};


export const useCircuitState = (): UseCircuitStateReturn => {
  const [slides, setSlides] = useState<Slide[]>([{ id: `slide_${Date.now()}`, components: [], wires: [] }]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedElement, setSelectedElement] = useState<{ id: string; type: 'component' | 'wire' } | null>(null);
  const [currentWireColor, setCurrentWireColor] = useState<string>('#111827');
  
  const [history, setHistory] = useState<CircuitHistoryState[]>([]);
  const [future, setFuture] = useState<CircuitHistoryState[]>([]);
  
  const [wiringState, setWiringState] = useState<WiringState>({
    isWiring: false,
    startComponentId: null,
    startTerminalId: null,
    startPoint: null,
    endPoint: null,
    intermediatePoints: [],
  });

  const activeSlide = slides[activeSlideIndex] || { id: '', components: [], wires: [] };
  const components = activeSlide.components;
  const wires = activeSlide.wires;

  const pushToHistory = useCallback((currentSlides: Slide[], currentActiveIndex: number) => {
    setHistory(prev => [...prev, { slides: currentSlides, activeSlideIndex: currentActiveIndex }]);
    setFuture([]); // Clear future on new action
  }, []);

  const addSlide = useCallback(() => {
    pushToHistory(slides, activeSlideIndex);
    const newSlide: Slide = { id: `slide_${Date.now()}`, components: [], wires: [] };
    const newSlides = [...slides, newSlide];
    setSlides(newSlides);
    setActiveSlideIndex(newSlides.length - 1);
  }, [slides, activeSlideIndex, pushToHistory]);

  const duplicateSlide = useCallback(() => {
    pushToHistory(slides, activeSlideIndex);

    const originalSlide = slides[activeSlideIndex];
    if (!originalSlide) return;

    const idMap = new Map<string, string>();

    const newComponents: CircuitComponent[] = originalSlide.components.map(comp => {
        const newId = `comp_${Date.now()}${Math.random().toString(36).substring(2, 9)}`;
        idMap.set(comp.id, newId);
        return { ...comp, id: newId };
    });

    const newWires: Wire[] = originalSlide.wires.map(wire => {
        const newFromId = idMap.get(wire.from.componentId);
        const newToId = idMap.get(wire.to.componentId);

        if (!newFromId || !newToId) return null;

        return {
            ...wire,
            id: `wire_${Date.now()}${Math.random().toString(36).substring(2, 9)}`,
            from: { ...wire.from, componentId: newFromId },
            to: { ...wire.to, componentId: newToId }
        };
    }).filter((w): w is Wire => w !== null);

    const newSlide: Slide = {
        id: `slide_${Date.now()}`,
        components: newComponents,
        wires: newWires,
    };
    
    const newSlides = [...slides, newSlide];
    setSlides(newSlides);
    setActiveSlideIndex(newSlides.length - 1);
  }, [slides, activeSlideIndex, pushToHistory]);

  const selectSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
        setActiveSlideIndex(index);
        setSelectedElement(null);
        cancelWiring();
    }
  }, [slides.length]);

  const addComponent = useCallback((type: ComponentType, position: Point) => {
    pushToHistory(slides, activeSlideIndex);
    const definition = COMPONENT_DEFINITIONS[type];
    const newComponent: CircuitComponent = {
      id: `comp_${Date.now()}`,
      type,
      position,
      terminals: definition.terminals,
      properties: { ...definition.defaultProperties },
    };
    const newSlides = slides.map((slide, index) => 
        index === activeSlideIndex 
            ? { ...slide, components: [...slide.components, newComponent] } 
            : slide
    );
    setSlides(newSlides);
  }, [slides, activeSlideIndex, pushToHistory]);

  const moveComponent = useCallback((id: string, position: Point) => {
    setSlides(prevSlides => prevSlides.map((slide, index) => {
      if (index === activeSlideIndex) {
        return {
          ...slide,
          components: slide.components.map(c => (c.id === id ? { ...c, position } : c))
        };
      }
      return slide;
    }));
  }, [activeSlideIndex]);

  const updateComponentProperty = useCallback((componentId: string, property: string, value: any) => {
    pushToHistory(slides, activeSlideIndex);
    setSlides(prevSlides => prevSlides.map((slide, index) => {
        if (index === activeSlideIndex) {
            return {
                ...slide,
                components: slide.components.map(c => {
                    if (c.id === componentId) {
                        const newProps = { ...c.properties, [property]: value };
                        if (c.type === ComponentType.LAMP && (property === 'maxVoltage' || property === 'watts')) {
                            const volts = newProps.maxVoltage ?? 0;
                            const watts = newProps.watts ?? 0;
                            if (watts > 0) newProps.resistance = (volts * volts) / watts;
                            else newProps.resistance = Infinity;
                        }
                        return { ...c, properties: newProps };
                    }
                    return c;
                })
            };
        }
        return slide;
    }));
  }, [slides, activeSlideIndex, pushToHistory]);

  const toggleSimulation = () => setIsSimulating(prev => !prev);
  
  const clearBoard = useCallback(() => {
    if (components.length > 0 || wires.length > 0) {
        pushToHistory(slides, activeSlideIndex);
        const newSlides = slides.map((slide, index) => 
            index === activeSlideIndex 
                ? { ...slide, components: [], wires: [] } 
                : slide
        );
        setSlides(newSlides);
        setIsSimulating(false);
    }
  }, [components, wires, slides, activeSlideIndex, pushToHistory]);
  
  const getTerminalAbsolutePosition = useCallback((componentId: string, terminalId: string): Point | null => {
    const component = components.find(c => c.id === componentId);
    if (!component) return null;
    const terminal = component.terminals.find(t => t.id === terminalId);
    if (!terminal) return null;
    const definition = COMPONENT_DEFINITIONS[component.type];
    if (!definition) return null;

    const rotatedOffset = getRotatedTerminalOffset(terminal, component.properties.rotation || 0, definition.width, definition.height);

    return { x: component.position.x + rotatedOffset.x, y: component.position.y + rotatedOffset.y };
  }, [components]);

  const startWiring = useCallback((componentId: string, terminalId: string) => {
    const startPos = getTerminalAbsolutePosition(componentId, terminalId);
    setWiringState({
      isWiring: true, startComponentId: componentId, startTerminalId: terminalId,
      startPoint: startPos, endPoint: startPos, intermediatePoints: [],
    });
  }, [getTerminalAbsolutePosition]);
  
  const handleWiringMouseMove = (position: Point) => {
    if (wiringState.isWiring) setWiringState(prev => ({ ...prev, endPoint: position }));
  };

  const addWiringPoint = (point: Point) => {
    if (wiringState.isWiring) setWiringState(prev => ({ ...prev, intermediatePoints: [...prev.intermediatePoints, point] }));
  };
  
  const cancelWiring = useCallback(() => {
    setWiringState({ isWiring: false, startComponentId: null, startTerminalId: null, startPoint: null, endPoint: null, intermediatePoints: [] });
  }, []);

  const finishWiring = useCallback((componentId: string, terminalId:string) => {
    if (wiringState.isWiring && wiringState.startComponentId && wiringState.startTerminalId) {
      if (wiringState.startComponentId === componentId) { cancelWiring(); return; }
      
      pushToHistory(slides, activeSlideIndex);

      const newWire: Wire = {
          id: `wire_${Date.now()}`,
          from: { componentId: wiringState.startComponentId, terminalId: wiringState.startTerminalId },
          to: { componentId, terminalId },
          color: currentWireColor,
          points: wiringState.intermediatePoints,
      };

      const newSlides = slides.map((slide, index) => 
        index === activeSlideIndex 
            ? { ...slide, wires: [...slide.wires, newWire] } 
            : slide
      );
      setSlides(newSlides);
      cancelWiring();
    }
  }, [wiringState, slides, activeSlideIndex, pushToHistory, currentWireColor, cancelWiring]);

  const toggleSwitch = useCallback((componentId: string) => {
    pushToHistory(slides, activeSlideIndex);
    setSlides(prevSlides => prevSlides.map((slide, index) => {
        if (index === activeSlideIndex) {
            return {
                ...slide,
                components: slide.components.map(c => {
                    if (c.id === componentId && c.type === ComponentType.SWITCH) {
                        const isOpen = !c.properties.isOpen;
                        return { ...c, properties: { ...c.properties, isOpen, resistance: isOpen ? Infinity : 0 } };
                    }
                    return c;
                })
            };
        }
        return slide;
    }));
  }, [slides, activeSlideIndex, pushToHistory]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setFuture(prev => [{ slides, activeSlideIndex }, ...prev]);
    setHistory(prev => prev.slice(0, prev.length - 1));
    setSlides(lastState.slides);
    setActiveSlideIndex(lastState.activeSlideIndex);
  }, [history, slides, activeSlideIndex]);
  
  const redo = useCallback(() => {
    if (future.length === 0) return;
    const nextState = future[0];
    setHistory(prev => [...prev, { slides, activeSlideIndex }]);
    setFuture(prev => prev.slice(1));
    setSlides(nextState.slides);
    setActiveSlideIndex(nextState.activeSlideIndex);
  }, [future, slides, activeSlideIndex]);

  const selectElement = useCallback((id: string | null, type: ('component' | 'wire') | null) => {
    if (id && type) {
        setSelectedElement({ id, type });
    } else {
        setSelectedElement(null);
    }
  }, []);

  const setWireColor = useCallback((color: string) => { setCurrentWireColor(color); }, []);

  const deleteSelectedElement = useCallback(() => {
    if (!selectedElement) return;
    pushToHistory(slides, activeSlideIndex);
    
    if (selectedElement.type === 'component') {
        const newSlides = slides.map((slide, index) => {
            if (index === activeSlideIndex) {
                return {
                    ...slide,
                    components: slide.components.filter(c => c.id !== selectedElement.id),
                    wires: slide.wires.filter(w => w.from.componentId !== selectedElement.id && w.to.componentId !== selectedElement.id)
                };
            }
            return slide;
        });
        setSlides(newSlides);
    } else if (selectedElement.type === 'wire') {
         const newSlides = slides.map((slide, index) => {
            if (index === activeSlideIndex) {
                return {
                    ...slide,
                    wires: slide.wires.filter(w => w.id !== selectedElement.id)
                };
            }
            return slide;
        });
        setSlides(newSlides);
    }

    setSelectedElement(null);
  }, [selectedElement, slides, activeSlideIndex, pushToHistory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape' && wiringState.isWiring) { e.preventDefault(); cancelWiring(); } };
    window.addEventListener('keydown', handleKeyDown);
    return () => { window.removeEventListener('keydown', handleKeyDown); };
  }, [wiringState.isWiring, cancelWiring]);

  useEffect(() => {
    if (!isSimulating) {
        const newSlides = slides.map((slide, index) => {
            if (index !== activeSlideIndex) return slide;
            return {
                ...slide,
                components: slide.components.map(c => {
                    const def = COMPONENT_DEFINITIONS[c.type];
                    
                    if (c.type === ComponentType.LAMP || c.type === ComponentType.RESISTOR || c.type === ComponentType.WATTMETER || c.type === ComponentType.MULTIMETER) {
                        const newProps = { ...c.properties };
                        
                        if (c.type === ComponentType.LAMP || c.type === ComponentType.RESISTOR || c.type === ComponentType.WATTMETER) {
                            newProps.power = def.defaultProperties.power;
                        }
                        if (c.type === ComponentType.LAMP) {
                            newProps.brightness = 0;
                        }
                        if (c.type === ComponentType.MULTIMETER || c.type === ComponentType.WATTMETER) {
                            newProps.value = def.defaultProperties.value;
                        }
                        return { ...c, properties: newProps };
                    }
                    return c;
                })
            };
        });
        if (JSON.stringify(newSlides) !== JSON.stringify(slides)) {
            setSlides(newSlides);
        }
        return;
    }

    const interval = setInterval(() => {
      setSlides(prevSlides => prevSlides.map((slide, index) => {
        if (index !== activeSlideIndex) return slide;
        
        const voltageSource = slide.components.find(c => c.type === ComponentType.BATTERY);
        if (!voltageSource) return slide;
        
        const connectedComponents = new Set<string>([voltageSource.id]);
        const toVisit = [voltageSource.id];
        const componentMap = new Map(slide.components.map(c => [c.id, c]));
        
        while(toVisit.length > 0) {
            const currentId = toVisit.pop()!;
            slide.wires.forEach(wire => {
                let nextId: string | null = null;
                if (wire.from.componentId === currentId && !connectedComponents.has(wire.to.componentId)) nextId = wire.to.componentId;
                else if (wire.to.componentId === currentId && !connectedComponents.has(wire.from.componentId)) nextId = wire.from.componentId;

                if (nextId) {
                    const nextComp = componentMap.get(nextId);
                    if (nextComp && nextComp.type !== ComponentType.GROUND) {
                        connectedComponents.add(nextId);
                        toVisit.push(nextId);
                    }
                }
            });
        }
        
        let totalVoltage = voltageSource.properties.voltage ?? 0;
        if (voltageSource.properties.flipped) totalVoltage = -totalVoltage;
        
        let totalResistance = 0;
        connectedComponents.forEach(id => {
            const c = componentMap.get(id);
            if(c) totalResistance += c.properties.resistance === Infinity ? Infinity : (c.properties.resistance || 0);
        });

        const loopCurrent = totalResistance > 0 && totalResistance !== Infinity ? totalVoltage / totalResistance : 0;
        
        const newComponents = slide.components.map(c => {
            let updatedProps = { ...c.properties };
            
            if (c.id === voltageSource.id && c.properties.simulateDischarge && Math.abs(loopCurrent) > 0) {
                const dischargeRate = 0.005;
                const currentVoltage = c.properties.voltage ?? 0;
                updatedProps.voltage = Math.max(0, currentVoltage - dischargeRate);
            }

            if (connectedComponents.has(c.id)) {
                const resistance = updatedProps.resistance === Infinity ? 0 : (updatedProps.resistance || 0);
                const voltageDrop = loopCurrent * resistance;
                const power = Math.abs(voltageDrop * loopCurrent);
                updatedProps.power = power;
                
                if (c.type === ComponentType.LAMP) updatedProps.brightness = Math.min(1, Math.sqrt(power / 5));
                if (c.type === ComponentType.WATTMETER) updatedProps.value = `${power.toFixed(2)}W`;
                if (c.type === ComponentType.MULTIMETER) updatedProps.value = `${Math.abs(voltageDrop).toFixed(2)}V`;
            }
            return { ...c, properties: updatedProps };
        });

        return { ...slide, components: newComponents };
      }));
    }, 200);

    return () => clearInterval(interval);
  }, [isSimulating, activeSlideIndex]);

  return { 
    slides, activeSlideIndex, components, wires, isSimulating, wiringState,
    canUndo: history.length > 0, canRedo: future.length > 0,
    selectedElement, currentWireColor,
    addComponent, moveComponent, updateComponentProperty, toggleSimulation, clearBoard,
    startWiring, handleWiringMouseMove, finishWiring, cancelWiring, toggleSwitch,
    undo, redo, selectElement, deleteSelectedElement, setWireColor, addWiringPoint,
    addSlide, duplicateSlide, selectSlide,
  };
};