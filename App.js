import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './context/AppContext';
import GameScreen from './screens/GameScreen';
import ScoresScreen from './screens/ScoresScreen';
import SettingsScreen from './screens/SettingsScreen';
import { getTheme } from './utils/theme';

const Tab = createBottomTabNavigator();

function Tabs() {
  const { settings } = useApp();
  const theme = getTheme(settings.dark);
  return (
    <NavigationContainer>
      <StatusBar style={settings.dark ? 'light' : 'dark'} />
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.card },
          headerTintColor: theme.text,
          tabBarStyle: { backgroundColor: theme.card, borderTopColor: theme.border },
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: '#888',
          tabBarIconStyle: { display: 'none' },
          tabBarLabelStyle: { fontSize: 15, paddingBottom: 10 },
        }}
      >
        <Tab.Screen name="Гра" component={GameScreen} />
        <Tab.Screen name="Рекорди" component={ScoresScreen} />
        <Tab.Screen name="Налаштування" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Tabs />
    </AppProvider>
  );
}
