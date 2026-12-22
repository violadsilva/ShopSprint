
import { useState, useEffect } from 'react';
// useEffect synchronizes that value with browser storage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
        //reads saved data
      const storedValue = localStorage.getItem(key);

      if (storedValue !== null) {
        return JSON.parse(storedValue) as T;
      }
      //if data is not store return inital value null
      return initialValue;
    } catch {
      //if 
      return initialValue;
    }
  });
//saves changes to localstorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Could not save to localStorage:', error);
    }
  }, [key, value]);
// as const: Preserves the return value as a tuple containing the value and its setter.
  return [value, setValue] as const;
}

export default useLocalStorage;
