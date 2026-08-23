import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

const messages = [
  {
    id: 1,
    sender: 'Repartidor',
    text: 'Buenas tardes, ya estoy en caseta con su entrega.',
    outgoing: false,
  },
  {
    id: 2,
    sender: 'Residente',
    text: 'Perfecto, ya autorice el acceso temporal.',
    outgoing: true,
  },
];

export default function ChatScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Chat de entrega</Text>
      <Text style={styles.subtitle}>
        Prototipo de comunicacion entre residente y repartidor.
      </Text>

      <View style={styles.thread}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[styles.bubble, message.outgoing ? styles.outgoing : styles.incoming]}
          >
            <Text style={styles.sender}>{message.sender}</Text>
            <Text style={styles.messageText}>{message.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.inputRow}>
        <TextInput
          editable={false}
          placeholder="Escribir mensaje"
          style={styles.input}
        />
        <View style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Enviar</Text>
        </View>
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
  thread: {
    flex: 1,
    gap: 10,
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 12,
    padding: 12,
  },
  incoming: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  outgoing: {
    alignSelf: 'flex-end',
    backgroundColor: '#2563eb',
  },
  sender: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748b',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 14,
    color: '#0f172a',
    lineHeight: 20,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  sendButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '800',
  },
});
