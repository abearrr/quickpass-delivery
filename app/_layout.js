import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

function TabIcon({ name, color, size }) {
  return <Ionicons name={name} color={color} size={size} />;
}

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#64748b',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: (props) => <TabIcon name="home" {...props} />,
        }}
      />
      <Tabs.Screen
        name="residente"
        options={{
          title: 'Residente',
          tabBarIcon: (props) => <TabIcon name="person" {...props} />,
        }}
      />
      <Tabs.Screen
        name="caseta"
        options={{
          title: 'Caseta',
          tabBarIcon: (props) => <TabIcon name="qr-code" {...props} />,
        }}
      />
      <Tabs.Screen
        name="admin"
        options={{
          title: 'Control',
          tabBarIcon: (props) => <TabIcon name="analytics" {...props} />,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: (props) => <TabIcon name="chatbubble-ellipses" {...props} />,
        }}
      />
    </Tabs>
  );
}
