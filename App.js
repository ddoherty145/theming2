import * as React from 'react';
import { Pressable } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { ThemeContext } from './ThemeContext';
import { lightTheme, darkTheme } from './theme';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';

const Tab = createBottomTabNavigator();

// Toggle button for the header: switches between light and dark mode
function ThemeToggleButton() {
  const { theme, mode, setMode } = React.useContext(ThemeContext);
  const nextMode = mode === 'light' ? 'dark' : 'light';
  return (
    <Pressable
      onPress={() => setMode(nextMode)}
      style={{ marginRight: theme.spacing.lg, padding: theme.spacing.sm }}
      accessibilityLabel={`Switch to ${nextMode} mode`}
    >
      <Ionicons
        name={mode === 'dark' ? 'sunny' : 'moon'}
        size={24}
        color={theme.colors.primary}
      />
    </Pressable>
  );
}

function AppContent() {
  const { theme } = React.useContext(ThemeContext);

  const navigationTheme = {
    ...DefaultTheme,
    dark: theme.dark,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border ?? '#ccc',
      notification: theme.colors.primary,
    },
  };

  const screenOptions = ({ route }) => ({
    headerTitleAlign: 'center',
    headerStyle: { backgroundColor: theme.colors.background },
    headerTintColor: theme.colors.text,
    headerRight: () => <ThemeToggleButton />,
    tabBarStyle: { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border },
    tabBarActiveTintColor: theme.colors.primary,
    tabBarInactiveTintColor: theme.colors.textMuted,
    tabBarIcon: ({ focused, color, size }) => {
      const icons = {
        Home: focused ? 'home' : 'home-outline',
        List: focused ? 'list' : 'list-outline',
      };
      return <Ionicons name={icons[route.name]} size={size} color={color} />;
    },
  });

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="List" component={ListScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [mode, setMode] = React.useState('light');
  const theme = mode === 'light' ? lightTheme : darkTheme;

  // Bonus — system dark mode: add "useColorScheme" to react-native import, then:
  // const scheme = useColorScheme();
  // const theme = scheme === 'dark' ? darkTheme : lightTheme;
  // Provider value={{ theme, mode: scheme ?? 'light', setMode: () => {} }}

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode }}>
      <AppContent />
    </ThemeContext.Provider>
  );
}
