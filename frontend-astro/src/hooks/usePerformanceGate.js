import { useState, useEffect } from 'react';
import useIsReactSnap from './useIsReactSnap';
import useAnimationPreference from './useAnimationPreference';

const getForceCapability = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    const params = new URLSearchParams(window.location.search);
    const forceCapability = params.get('e2eForceCapability');

    if (forceCapability === 'low' || forceCapability === 'high') {
        return forceCapability;
    }

    return null;
};

const THRESHOLDS = {
    CORES: 6,
    MEMORY: 4,
    MIN_NETWORK: ['2g', 'slow-2g']
};

const evaluateGate = ({
    forceCapability,
    shouldAnimate,
    saveData,
    cores,
    memory,
    effectiveType,
}) => {
    if (!shouldAnimate || saveData) {
        return false;
    }

    if (forceCapability === 'low') {
        return false;
    }

    if (forceCapability === 'high') {
        return true;
    }

    const meetsCpu = Number.isFinite(cores) ? cores >= THRESHOLDS.CORES : false;
    const meetsMemory = typeof memory === 'number' ? memory >= THRESHOLDS.MEMORY : true;
    const meetsNetwork = effectiveType ? !THRESHOLDS.MIN_NETWORK.includes(effectiveType) : true;

    return meetsCpu && meetsMemory && meetsNetwork;
};


const getSystemMetrics = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const effectiveType = connection ? connection.effectiveType : null;
    const cores = Number.isFinite(navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : null;
    const memory = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null;

    // Removed duplicate prefersReducedMotion check - passed from hook
    const saveData = Boolean(connection && connection.saveData);
    const webgl = (() => {
        try {
            const canvas = document.createElement('canvas');
            return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
        } catch {
            return false;
        }
    })();

    return {
        cores,
        memory,
        effectiveType,
        connection: effectiveType,
        saveData,
        webgl,
    };
};

export const usePerformanceGate = () => {
    const isReactSnap = useIsReactSnap();
    const { shouldAnimate } = useAnimationPreference();

    const [state, setState] = useState(() => {
        // If SSR or ReactSnap, we are "done" immediately with defaults.
        // If client, we are "loading" (calculating metrics).
        const initialLoading = typeof window !== 'undefined' && !isReactSnap;

        return {
            meetsThreshold: false, // Default fail-safe
            isLoading: initialLoading,
            systemMetrics: null,
        };
    });

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        if (isReactSnap) {
            return;
        }

        const forceCapability = getForceCapability();
        const systemMetrics = getSystemMetrics();

        const meetsThreshold = evaluateGate({
            forceCapability,
            shouldAnimate,
            saveData: systemMetrics?.saveData ?? false,
            cores: systemMetrics?.cores ?? null,
            memory: systemMetrics?.memory ?? null,
            effectiveType: systemMetrics?.effectiveType ?? null,
        });

        // Add reduced motion to system metrics for completeness
        const completeMetrics = {
            ...systemMetrics,
            shouldAnimate
        };

        setState({ meetsThreshold, isLoading: false, systemMetrics: completeMetrics });

    }, [isReactSnap, shouldAnimate]);

    return state;
};
