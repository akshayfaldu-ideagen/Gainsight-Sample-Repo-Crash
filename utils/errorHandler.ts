import { setError } from './errorState';

// Set up global error handler for unhandled errors
export function setupGlobalErrorHandling() {
  try {
    // Try to import ErrorUtils - it might not be available immediately
    const { ErrorUtils } = require('react-native');
    
    if (ErrorUtils && typeof ErrorUtils.getGlobalHandler === 'function') {
      const originalHandler = ErrorUtils.getGlobalHandler();

      ErrorUtils.setGlobalHandler((error: Error, isFatal?: boolean) => {
        // Log error to console
        console.error('Global error handler caught:', error, 'isFatal:', isFatal);
        
        // Store error in global state so it can be displayed
        setError(error);
        
        // Call original handler to maintain default behavior
        // In production, this might show a red screen, but we want to override it
        // Comment out the original handler call to prevent default red screen
        // if (originalHandler) {
        //   originalHandler(error, isFatal);
        // }
      });
    } else {
      console.warn('ErrorUtils not available, using fallback error handling');
    }
  } catch (error) {
    console.warn('Could not set up ErrorUtils handler:', error);
  }

  // Handle unhandled promise rejections
  if (typeof global !== 'undefined') {
    const originalUnhandledRejection = (global as any).onunhandledrejection;
    
    (global as any).onunhandledrejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled promise rejection:', event.reason);
      
      // Convert promise rejection to Error if needed
      const error = event.reason instanceof Error 
        ? event.reason 
        : new Error(String(event.reason));
      
      // Store error in global state
      setError(error);
      
      if (originalUnhandledRejection) {
        originalUnhandledRejection(event);
      }
    };
  }

  // Also set up window.onerror for web/Expo web compatibility
  if (typeof window !== 'undefined') {
    const originalWindowError = window.onerror;
    
    window.onerror = (message, source, lineno, colno, error) => {
      console.error('Window error:', message, error);
      
      const errorObj = error || new Error(String(message));
      setError(errorObj);
      
      if (originalWindowError) {
        return originalWindowError(message, source, lineno, colno, error);
      }
      return false;
    };
  }
}

