import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function CasetaScreen() {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('Esperando validacion...');

  const validateCode = () => {
    const normalized = code.trim().toUpperCase();

    if (normalized.startsWith('QP-') && normalized.length >= 7) {
      setMessage('Acceso valido. Residente notificado y entrada registrada.');
    } else {
      setMessage('Codigo invalido. Solicita un nuevo acceso temporal al residente.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Modo caseta</Text>
      <Text style={styles.subtitle}>
        Simulacion del punto donde caseta valida el acceso presentado por el
        repartidor.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Codigo temporal</Text>
        <TextInput
          value={code}
          onChangeText={setCode}
          placeholder="Ejemplo: QP-AB12CD34"
          style={styles.input}
          autoCapitalize="characters"
        />

        <Pressable style={styles.button} onPress={validateCode}>
          <Text style={styles.buttonText}>Validar acceso</Text>
        </Pressable>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Resultado</Text>
        <Text style={styles.resultText}>{message}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
    gap: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
  resultCard: {
    backgroundColor: '#ecfeff',
    borderRadius: 12,
    padding: 16,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#155e75',
    marginBottom: 8,
  },
  resultText: {
    fontSize: 14,
    color: '#155e75',
    lineHeight: 20,
  },
});
