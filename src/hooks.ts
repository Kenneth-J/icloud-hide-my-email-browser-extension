import {
  Dispatch,
  useEffect,
  useState,
  SetStateAction,
  useCallback,
  useRef,
} from 'react';
import browser from 'webextension-polyfill';
import isEqual from 'lodash.isequal';
import {
  getBrowserStorageValue,
  setBrowserStorageValue,
  Store,
} from './storage';

export function useBrowserStorageState<K extends keyof Store>(
  key: K,
  initialValue: Store[K]
): [Store[K], Dispatch<SetStateAction<Store[K]>>, boolean] {
  const [state, setState] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(true);
  const initialValueRef = useRef(initialValue);
  initialValueRef.current = initialValue;

  useEffect(() => {
    let cancelled = false;

    async function getBrowserStorageState() {
      setIsLoading(true);
      const value = await getBrowserStorageValue(key);

      if (!cancelled && value !== undefined) {
        setState((prevState) =>
          isEqual(prevState, value) ? prevState : value
        );
      }
    }

    getBrowserStorageState()
      .catch(console.error)
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [key]);

  useEffect(() => {
    const handleStorageChange = (
      changes: Record<string, browser.Storage.StorageChange>,
      namespace: string
    ) => {
      if (namespace !== 'local' || !(key in changes)) {
        return;
      }

      const nextValue = changes[key].newValue as Store[K] | undefined;
      const resolvedValue =
        nextValue === undefined ? initialValueRef.current : nextValue;

      setState((prevState) =>
        isEqual(prevState, resolvedValue) ? prevState : resolvedValue
      );
    };

    browser.storage.onChanged.addListener(handleStorageChange);
    return () => {
      browser.storage.onChanged.removeListener(handleStorageChange);
    };
  }, [key]);

  const setBrowserStorageState = useCallback(
    (value: SetStateAction<Store[K]>) =>
      setState((prevState) => {
        const newValue = value instanceof Function ? value(prevState) : value;
        setBrowserStorageValue(key, newValue);
        return newValue;
      }),
    [key]
  );

  return [state, setBrowserStorageState, isLoading];
}
