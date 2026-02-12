import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sun, Moon, Star } from 'lucide-react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Simulación de toggle (no funcional, solo UI)
  const [isDay, setIsDay] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Círculo decorativo superior izquierdo */}
        <View style={styles.topCircle} />
        {/* Círculo decorativo inferior derecho */}
        <View style={styles.bottomCircle} />

        {/* Toggle Switch con icono de sol */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.toggle}
            onPress={() => setIsDay(!isDay)}
          >
            <Sun color="#FFD43B" size={22} />
          </TouchableOpacity>
        </View>

        {/* Logo central */}
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#4c6ef5', '#5c7cfa']}
            style={styles.logoGradient}
            start={{ x: 0.2, y: 0.2 }}
            end={{ x: 0.8, y: 0.8 }}
          >
            <Moon color="#fff" size={38} style={{ position: 'absolute', left: 22, top: 18 }} />
            <Star color="#fff" size={16} style={{ position: 'absolute', right: 22, top: 18 }} />
            <Star color="#fff" size={10} style={{ position: 'absolute', right: 30, top: 38 }} />
          </LinearGradient>
        </View>

        {/* Título y subtítulo */}
        <Text style={styles.title}>SOMNUS</Text>
        <Text style={styles.subtitle}>Descansa mejor, vive mejor</Text>

        {/* Card de formulario */}
        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>CORREO ELECTRÓNICO</Text>
            <TextInput
              style={styles.input}
              placeholder="tucorreo@ejemplo.com"
              placeholderTextColor="#BDBDBD"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>CONTRASEÑA</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#BDBDBD"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
          <TouchableOpacity activeOpacity={0.85} style={styles.buttonContainer}>
            <LinearGradient
              colors={['#5B7CF3', '#4c6ef5']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>INICIAR SESIÓN</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              ¿No tienes cuenta?{' '}
              <Text style={styles.footerLink}>Regístrate</Text>
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const CIRCLE_SIZE = 260;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
  },
  topCircle: {
    position: 'absolute',
    top: -CIRCLE_SIZE * 0.35,
    left: -CIRCLE_SIZE * 0.25,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: '#Eef2ff',
    zIndex: 0,
  },
  bottomCircle: {
    position: 'absolute',
    bottom: -CIRCLE_SIZE * 0.25,
    right: -CIRCLE_SIZE * 0.2,
    width: CIRCLE_SIZE * 1.1,
    height: CIRCLE_SIZE * 1.1,
    borderRadius: (CIRCLE_SIZE * 1.1) / 2,
    backgroundColor: '#Eef2ff',
    zIndex: 0,
  },
  toggleContainer: {
    position: 'absolute',
    top: 18,
    right: 24,
    zIndex: 2,
  },
  toggle: {
    backgroundColor: '#f4f6fb',
    borderRadius: 18,
    paddingVertical: 4,
    paddingHorizontal: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
  },
  logoContainer: {
    marginTop: 70,
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  logoGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1b1e',
    letterSpacing: 1,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  subtitle: {
    fontSize: 15,
    color: '#6c6f7a',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 28,
    marginTop: 2,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  card: {
    width: '88%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 22,
    marginTop: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.13,
    shadowRadius: 18,
    zIndex: 2,
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 7,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#E0E0E0',
    borderWidth: 1.2,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: '#222',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  buttonContainer: {
    marginTop: 8,
    marginBottom: 10,
  },
  button: {
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#4c6ef5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16.5,
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  footer: {
    alignItems: 'center',
    marginTop: 2,
  },
  footerText: {
    fontSize: 13,
    color: '#888',
  },
  footerLink: {
    color: '#4c6ef5',
    fontWeight: 'bold',
  },
});