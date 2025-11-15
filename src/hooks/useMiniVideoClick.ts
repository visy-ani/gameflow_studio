import { useState, useCallback } from 'react';

/**
 * Custom hook for managing mini video click state
 * Used in HeroSection for video navigation
 */
export const useMiniVideoClick = () => {
  const [hasClicked, setHasClicked] = useState(false);

  const handleClick = useCallback(() => {
    setHasClicked(true);
  }, []);

  return { hasClicked, handleClick };
};

