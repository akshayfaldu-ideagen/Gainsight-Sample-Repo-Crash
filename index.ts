import { registerRootComponent } from 'expo';
import { setupGlobalErrorHandling } from './utils/errorHandler';

import App from './App';

// Set up global error handling for production builds
// This ensures errors are caught and displayed even in production
// Use setTimeout to ensure React Native modules are fully loaded
setTimeout(() => {
  try {
    setupGlobalErrorHandling();
  } catch (error) {
    console.warn('Failed to set up global error handling:', error);
  }
}, 100);

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
