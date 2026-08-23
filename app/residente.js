import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

function createAccessCode() {
  const token = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `QP-${token}`;
}

export default function ResidenteScreen() {
  const [destination, setDestination] = useState('Casa 12');
  const [deliveryType, setDeliveryType] = useState('Pedido de comida');
  const [accessCode, setAccessCode] = useState('');

  const hasActiveDelivery = Boolean(accessCode);

  const activateDelivery = () => {
    setAccessCode(createAccessCode());
  };

  const cancelDelivery = () => {
    setAccessCode('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Panel del residente</Text>
      <Text style={styles.subtitle}>
        Activa la espera de una entrega y comparte un acceso temporal con el
        repartidor.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Destino</Text>
        <TextInput value={destination} onChangeText={setDestination} style={styles.input} />

        <Text style={styles.label}>Tipo de entrega</Text>
        <TextInput value={deliveryType} onChangeText={setDeliveryType} style={styles.input} />

        <Pressable
          style={[styles.button, hasActiveDelivery && styles.secondaryButton]}
          onPress={hasActiveDelivery ? cancelDelivery : activateDelivery}
        >
          <Text style={styles.buttonText}>
            {hasActiveDelivery ? 'Cancelar entrega' : 'Generar acceso temporal'}
          </Text>
        </Pressable>
      </View>

      {hasActiveDelivery ? (
        <View style={styles.qrCard}>
          <Text style={styles.qrTitle}>Acceso temporal activo</Text>
          <View style={styles.fakeQrBox}>
            <Text style={styles.fakeQr}>QR</Text>
          </View>
          <Text style={styles.code}>{accessCode}</Text>
          <Text style={styles.qrHint}>
            MVP simulado: el siguiente paso es reemplazar este bloque por un QR
            real generado desde el codigo.
          </Text>
        </View>
      ) : (
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>No hay entregas activas.</Text>
        </View>
      )}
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
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#334155',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
  qrCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
  },
  fakeQrBox: {
    width: 176,
    height: 176,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#94a3b8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  fakeQr: {
    fontSize: 40,
    fontWeight: '900',
    color: '#64748b',
  },
  code: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 8,
  },
  qrHint: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 18,
  },
  statusBox: {
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 12,
  },
  statusText: {
    color: '#1e3a8a',
    fontSize: 14,
    fontWeight: '700',
  },
});
