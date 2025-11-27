import React, { useState, useEffect } from 'react';
import { subscribeToError, clearError, getError } from '../utils/errorState';
import ErrorScreen from './ErrorScreen';

export default function GlobalErrorHandler({ children }: { children: React.ReactNode }) {
  const [error, setErrorState] = useState<Error | null>(getError());

  useEffect(() => {
    const unsubscribe = subscribeToError((err) => {
      setErrorState(err);
    });

    return unsubscribe;
  }, []);

  const handleReset = () => {
    clearError();
    setErrorState(null);
  };

  if (error) {
    return <ErrorScreen error={error} resetError={handleReset} />;
  }

  return <>{children}</>;
}

