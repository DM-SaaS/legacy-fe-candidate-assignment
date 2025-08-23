import { useState, useCallback } from 'react';

/**
 * Generic hook for managing a Set of toggled items
 * Useful for managing expanded/collapsed states, selected items, etc.
 */
export const useToggleSet = <T>(initialSet?: Set<T>) => {
  const [items, setItems] = useState<Set<T>>(initialSet || new Set());

  const toggle = useCallback((item: T) => {
    setItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(item)) {
        newSet.delete(item);
      } else {
        newSet.add(item);
      }
      return newSet;
    });
  }, []);

  const add = useCallback((item: T) => {
    setItems(prev => new Set(prev).add(item));
  }, []);

  const remove = useCallback((item: T) => {
    setItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(item);
      return newSet;
    });
  }, []);

  const clear = useCallback(() => {
    setItems(new Set());
  }, []);

  const has = useCallback((item: T) => {
    return items.has(item);
  }, [items]);

  const size = items.size;

  return { 
    items, 
    toggle, 
    add, 
    remove, 
    clear, 
    has, 
    size 
  };
};
