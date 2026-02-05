import { useState, useEffect } from 'react';
import { isTouchDevice as checkIsTouch } from '../utils/ssrSafe';

/**
 * useIsTouchDevice - SSR-safe hook to detect touch capabilities
 * @returns {boolean} true if device supports touch
 */
const useIsTouchDevice = () => {
    // Lazy initialization for SSR safety + immediate client capability check
    const [isTouch, setIsTouch] = useState(() => checkIsTouch());

    useEffect(() => {
        // Re-check on mount to handle any hydration mismatches or dynamic changes
        setIsTouch(checkIsTouch());
    }, []);

    return isTouch;
};

export default useIsTouchDevice;
