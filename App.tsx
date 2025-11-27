import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { ErrorBoundary } from './components/ErrorBoundary';
import GlobalErrorHandler from './components/GlobalErrorHandler';
import { GainsightPX } from '@gainsight-px/react-native-gainsight-px';
import { useEffect } from 'react';

function AppContent() {


  useEffect(() => {
    try {
      GainsightPX.getInstance().screenEvent("Home", "Home");
    } catch (error) {
      console.log("🚀 ~ logScreenView ~ error:", error)
    }

  }, []);
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <GlobalErrorHandler>
      <ErrorBoundary>
        <AppContent />
      </ErrorBoundary>
    </GlobalErrorHandler>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
