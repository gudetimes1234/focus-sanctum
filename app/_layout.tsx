import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import * as Font from 'expo-font';
import * as Notifications from 'expo-notifications';
import { AppProvider } from '../src/context/AppContext';
import { colors } from '../src/constants/theme';

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Cinzel: require('../assets/fonts/Cinzel-Regular.ttf'),
          'Cinzel-Bold': require('../assets/fonts/Cinzel-Bold.ttf'),
          'Cinzel-SemiBold': require('../assets/fonts/Cinzel-SemiBold.ttf'),
        });
      } catch (error) {
        console.log('Font loading error:', error);
        // Continue without custom fonts
      }
      setFontsLoaded(true);
    }

    async function requestNotificationPermissions() {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.log('Notification permissions not granted');
      }
    }

    loadFonts();
    requestNotificationPermissions();
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.accent.gold} />
      </View>
    );
  }

  return (
    <AppProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background.primary },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
  },
});
