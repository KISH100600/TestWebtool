// contexts/LoadingContext.js
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";

const LoadingContext = createContext({
  loading: false,
  setLoading: () => {},
});

export const useLoadingContext = () => useContext(LoadingContext);

export const LoadingProvider = ({
  children,
  loading: externalLoading = false,
}) => {
  const [internalLoading, setInternalLoading] = useState(false);

  // true if either redux-based or manually set
  const combinedLoading = externalLoading || internalLoading;

  const setLoading = useCallback((state) => {
    setInternalLoading(state);
  }, []);

  const requireProps = useMemo(
    () => ({
      loading: combinedLoading,
      setLoading: setLoading,
    }),
    [combinedLoading, setLoading]
  );

  return <LoadingContext value={requireProps}>{children}</LoadingContext>;
};
