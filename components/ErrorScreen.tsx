import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

interface ErrorScreenProps {
  error: Error;
  resetError?: () => void;
}

export default function ErrorScreen({ error, resetError }: ErrorScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⚠️ App Error</Text>
        <Text style={styles.subtitle}>Something went wrong</Text>
        
        <ScrollView style={styles.errorContainer}>
          <Text style={styles.errorLabel}>Error Message:</Text>
          <Text style={styles.errorMessage}>{error.message || 'Unknown error'}</Text>
          
          {error.stack && (
            <>
              <Text style={styles.errorLabel}>Stack Trace:</Text>
              <Text style={styles.stackTrace}>{error.stack}</Text>
            </>
          )}
          
          {error.name && (
            <>
              <Text style={styles.errorLabel}>Error Type:</Text>
              <Text style={styles.errorMessage}>{error.name}</Text>
            </>
          )}
        </ScrollView>
        
        {resetError && (
          <TouchableOpacity style={styles.button} onPress={resetError}>
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  errorContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    maxHeight: '60%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  errorLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
    marginBottom: 5,
  },
  errorMessage: {
    fontSize: 14,
    color: '#d32f2f',
    fontFamily: 'monospace',
    marginBottom: 10,
  },
  stackTrace: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#1976d2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

