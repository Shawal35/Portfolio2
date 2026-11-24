import { useCallback, useSyncExternalStore } from 'react';

// True on devices with a real mouse or trackpad; false on touch screens.
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
