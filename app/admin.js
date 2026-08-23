import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const records = [
  { id: 1, home: 'Casa 12', provider: 'Rappi', time: '14:03', status: 'Entregado' },
  { id: 2, home: 'Casa 8', provider: 'Uber Eats', time: '15:17', status: 'En caseta' },
  { id: 3, home: 'Casa 21', provider: 'Amazon', time: '16:02', status: 'Salida registrada' },
];

export default function AdminScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Historial y control</Text>
      <Text style={styles.subtitle}>
        Bitacora digital para consultar actividad de entregas y accesos.
      </Text>

      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiNumber}>12</Text>
          <Text style={styles.kpiLabel}>Accesos hoy</Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiNumber}>1.3 min</Text>
          <Text style={styles.kpiLabel}>Tiempo promedio</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {records.map((item) => (
          <View key={item.id} style={styles.rowCard}>
            <Text style={styles.rowTitle}>{item.provider}</Text>
            <Text style={styles.rowText}>Destino: {item.home}</Text>
            <Text style={styles.rowText}>Hora: {item.time}</Text>
            <Text style={styles.rowState}>{item.status}</Text>
          </View>
        ))}
      </ScrollView>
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
  kpiRow: {
    flexDirection: 'row',
    gap: 10,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  kpiNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0f172a',
  },
  kpiLabel: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
  },
  list: {
    gap: 10,
  },
  rowCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  rowText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 2,
  },
  rowState: {
    fontSize: 13,
    fontWeight: '800',
    color: '#047857',
    marginTop: 8,
  },
});
