import { Link } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const menuItems = [
  {
    href: '/residente',
    title: 'Residente',
    subtitle: 'Activa una entrega y genera un acceso temporal.',
  },
  {
    href: '/caseta',
    title: 'Caseta / Repartidor',
    subtitle: 'Valida el codigo de acceso en la entrada.',
  },
  {
    href: '/admin',
    title: 'Historial y control',
    subtitle: 'Consulta actividad, estados y tiempos de acceso.',
  },
  {
    href: '/chat',
    title: 'Chat',
    subtitle: 'Comunica al residente con el repartidor.',
  },
];

function MenuCard({ href, title, subtitle }) {
  return (
    <Link href={href} asChild>
      <Pressable style={styles.card}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardText}>{subtitle}</Text>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>QuickPass Delivery</Text>
      <Text style={styles.subtitle}>
        Prototipo movil para avisar entregas en caseta con accesos temporales.
      </Text>

      <View style={styles.grid}>
        {menuItems.map((item) => (
          <MenuCard key={item.href} {...item} />
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Objetivo del MVP</Text>
        <Text style={styles.infoText}>
          Reducir filas en caseta, avisar al residente y conservar una bitacora
          basica de accesos.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 14,
    backgroundColor: '#f8fafc',
  },
  title: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 21,
  },
  grid: {
    gap: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  infoBox: {
    marginTop: 6,
    backgroundColor: '#dbeafe',
    borderRadius: 12,
    padding: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
    color: '#1e3a8a',
  },
  infoText: {
    fontSize: 14,
    color: '#1e3a8a',
    lineHeight: 20,
  },
});
