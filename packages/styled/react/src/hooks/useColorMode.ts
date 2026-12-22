import { get, onChange } from '../core/colorMode';
import { useState, useEffect } from 'react';

/**
 *
 * @returns Current color mode value (light or dark)
 */
export const useColorMode = () => {
  const [currentColorMode, setCurrentColorMode] = useState(get());
  useEffect(() => {
    // Return the unsubscribe function so the listener is removed on unmount.
    return onChange((colorMode: any) => {
      setCurrentColorMode(colorMode);
    });
  }, []);

  return currentColorMode;
};
