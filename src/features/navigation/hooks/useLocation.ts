import { useState } from 'react';
import type { PostOffice } from '../types/location.types';
import { getLocationByPinCode } from '../services/location.services';

function useLocation() {
  const [location, setLocation] = useState<PostOffice | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function lookupPinCode(
    pinCode: string
  ): Promise<PostOffice | null> {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getLocationByPinCode(pinCode);

      const foundLocation = data[0] ?? null;

      setLocation(foundLocation);

      return foundLocation;
    } catch (error: unknown) {
      setLocation(null);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Something went wrong. Please try again.');
      }

      return null;
    } finally {
      setIsLoading(false);
    }
  }

  return {
    location,
    isLoading,
    error,
    lookupPinCode,
  };
}

export default useLocation;
