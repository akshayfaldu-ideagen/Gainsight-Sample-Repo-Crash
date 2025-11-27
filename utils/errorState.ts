let currentError: Error | null = null;
let errorListeners: Array<(error: Error | null) => void> = [];

export function setError(error: Error | null) {
  currentError = error;
  errorListeners.forEach(listener => listener(error));
}

export function getError(): Error | null {
  return currentError;
}

export function subscribeToError(listener: (error: Error | null) => void) {
  errorListeners.push(listener);
  return () => {
    errorListeners = errorListeners.filter(l => l !== listener);
  };
}

export function clearError() {
  setError(null);
}

