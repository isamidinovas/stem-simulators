
import { useRef, useCallback } from 'react';

export const useAudio = () => {
    const audioCtx = useRef<AudioContext | null>(null);
    const oscillator = useRef<OscillatorNode | null>(null);
    const gainNode = useRef<GainNode | null>(null);

    const setupAudio = useCallback(() => {
        if (!audioCtx.current) {
            audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            oscillator.current = audioCtx.current.createOscillator();
            gainNode.current = audioCtx.current.createGain();
            
            oscillator.current.type = 'sine';
            oscillator.current.connect(gainNode.current);
            gainNode.current.connect(audioCtx.current.destination);
            gainNode.current.gain.setValueAtTime(0, audioCtx.current.currentTime);
            oscillator.current.start();
        }
    }, []);

    const play = useCallback(() => {
        setupAudio();
        if (audioCtx.current && gainNode.current) {
            gainNode.current.gain.exponentialRampToValueAtTime(0.1, audioCtx.current.currentTime + 0.1);
        }
    }, [setupAudio]);

    const stop = useCallback(() => {
        if (audioCtx.current && gainNode.current) {
            gainNode.current.gain.exponentialRampToValueAtTime(0.0001, audioCtx.current.currentTime + 0.1);
        }
    }, []);

    const setFrequency = useCallback((freq: number) => {
        if (audioCtx.current && oscillator.current) {
            oscillator.current.frequency.setTargetAtTime(freq, audioCtx.current.currentTime, 0.01);
        }
    }, []);
    
    return { play, stop, setFrequency };
};
