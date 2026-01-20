'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * Hook for managing keyboard navigation in a list of items
 */
const useFocusNavigation = (itemCount: number, initialFocusIndex: number = 0) => {
  const [focusedIndex, setFocusedIndex] = useState(initialFocusIndex);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setFocusedIndex(prev => (prev + 1) % itemCount);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setFocusedIndex(prev => (prev - 1 + itemCount) % itemCount);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setFocusedIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setFocusedIndex(itemCount - 1);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('keydown', handleKeyDown);
      return () => container.removeEventListener('keydown', handleKeyDown);
    }
  }, [itemCount]);

  return {
    focusedIndex,
    setFocusedIndex,
    containerRef,
    focusProps: {
      tabIndex: 0,
      role: 'listbox',
    },
  };
};

export default useFocusNavigation;