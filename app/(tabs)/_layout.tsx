import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6c63ff',
        tabBarInactiveTintColor: '#555',
        tabBarStyle: {
          backgroundColor: '#111',
          borderTopColor: '#222',
        },
        headerStyle: { backgroundColor: '#0a0a0a' },
        headerTintColor: '#fff',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Scan', tabBarLabel: 'Scan' }}
      />
      <Tabs.Screen
        name="compress"
        options={{ title: 'Compress', tabBarLabel: 'Compress' }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'Settings', tabBarLabel: 'Settings' }}
      />
    </Tabs>
  );
}
