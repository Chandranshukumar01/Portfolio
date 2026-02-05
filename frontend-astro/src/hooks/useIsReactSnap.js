import { useState, useEffect } from 'react';
import { isReactSnap as checkIsReactSnap } from '../utils/ssrSafe';

/**
 * useIsReactSnap - SSR-safe hook to detect ReactSnap pre-rendering
 * @returns {boolean} true if running within ReactSnap
 */
const useIsReactSnap = () => {
    const [isReactSnap, setIsReactSnap] = useState(() => checkIsReactSnap());

    useEffect(() => {
        setIsReactSnap(checkIsReactSnap());
    }, []);

    return isReactSnap;
};

export default useIsReactSnap;
