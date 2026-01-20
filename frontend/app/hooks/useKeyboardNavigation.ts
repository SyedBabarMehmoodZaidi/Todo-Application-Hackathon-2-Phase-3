'use client';

import { useCallback, useEffect } from 'react';

type KeyboardHandler = (event: KeyboardEvent) => void;

interface UseKeyboardNavigationOptions {
  keys: string[];
  handler: KeyboardHandler;
  condition?: boolean;
}

/**
 * Custom hook for handling keyboard navigation
 */
const useKeyboardNavigation = ({
  keys,
  handler,
  condition = true,
}: UseKeyboardNavigationOptions) => {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!condition) return;

      if (keys.includes(event.key)) {
        event.preventDefault();
        handler(event);
      }
    },
    [keys, handler, condition]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};

export default useKeyboardNavigation;