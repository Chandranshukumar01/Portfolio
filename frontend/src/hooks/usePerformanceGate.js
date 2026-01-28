import { useState, useEffect } from 'react';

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

const evaluateGate = ({
    forceCapability,
    prefersReducedMotion,
    saveData,
    cores,
    memory,
    effectiveType,
}) => {
    if (prefersReducedMotion || saveData) {
        return false;
    }

    if (forceCapability === 'low') {
        return false;
    }

    if (forceCapability === 'high') {
        return true;
    }

    const meetsCpu = Number.isFinite(cores) ? cores >= 6 : false;
    const meetsMemory = typeof memory === 'number' ? memory >= 4 : true;
    const meetsNetwork = effectiveType ? !['2g', 'slow-2g'].includes(effectiveType) : true;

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
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(connection && connection.saveData);
    const webgl = (() => {
        try {
            const canvas = document.createElement('canvas');
            return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
        } catch (e) {
            return false;
        }
    })();

    return {
        cores,
        memory,
        effectiveType,
        connection: effectiveType,
        prefersReducedMotion,
        saveData,
        webgl,
    };
};

export const usePerformanceGate = () => {
    const [state, setState] = useState(() => {
        if (typeof window === 'undefined') {
            return { meetsThreshold: true, isLoading: false, systemMetrics: null };
        }

        const forceCapability = getForceCapability();
        const systemMetrics = getSystemMetrics();

        const meetsThreshold = evaluateGate({
            forceCapability,
            prefersReducedMotion: systemMetrics?.prefersReducedMotion ?? false,
            saveData: systemMetrics?.saveData ?? false,
            cores: systemMetrics?.cores ?? null,
            memory: systemMetrics?.memory ?? null,
            effectiveType: systemMetrics?.effectiveType ?? null,
        });

        return { meetsThreshold, isLoading: false, systemMetrics };
    });

    useEffect(() => {
        const forceCapability = getForceCapability();
        const systemMetrics = getSystemMetrics();

        const meetsThreshold = evaluateGate({
            forceCapability,
            prefersReducedMotion: systemMetrics?.prefersReducedMotion ?? false,
            saveData: systemMetrics?.saveData ?? false,
            cores: systemMetrics?.cores ?? null,
            memory: systemMetrics?.memory ?? null,
            effectiveType: systemMetrics?.effectiveType ?? null,
        });

        setState({ meetsThreshold, isLoading: false, systemMetrics });

        console.log('[PerformanceGate] Status:', {
            meetsThreshold,
            systemMetrics,
        });
    }, []);

    return state;
};
