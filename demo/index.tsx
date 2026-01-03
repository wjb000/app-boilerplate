// app/index.tsx – Dead Simple Modern Boilerplate Home Screen
// Minimal, clean, theme-ready – no custom aliases/components to avoid errors
// Uses standard RN for zero resolution issues; add themed files later if needed

import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <Text style={styles.subtitle}>Your app starts here</Text>
      <Link href="/explore" style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 24,
    backgroundColor: '#1A1A1A', // Modern dark bg
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#DDD',
    opacity: 0.7,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    backgroundColor: '#6366F1', // indigo-500
    borderRadius: 9999,
  },
  buttonText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '600',
  },
});
