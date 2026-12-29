import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import {
  useFonts,
  PlayfairDisplay_400Regular,
  PlayfairDisplay_600SemiBold,
} from '@expo-google-fonts/playfair-display';
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { store } from './src/store/store';
import { useAppSelector } from './src/store/hooks';
import { hydrateAppStore } from './src/store/hydrate';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AppThemeProvider } from './src/theme/ThemeProvider';
import { lightColors } from './src/theme/colors';

function AppReady() {
  return (
    <AppThemeProvider>
      <AppShell />
    </AppThemeProvider>
  );
}

function AppShell() {
  return (
    <>
      <RootNavigator />
      <ThemedStatusBar />
    </>
  );
}

function ThemedStatusBar() {
  const preference = useAppSelector((state) => state.profile.profile.themePreference);
  return <StatusBar style={preference === 'dark' ? 'light' : 'dark'} />;
}

export default function App() {
  const [hydrated, setHydrated] = useState(false);
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_600SemiBold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  useEffect(() => {
    void hydrateAppStore().then(() => setHydrated(true));
  }, []);

  if (!fontsLoaded || !hydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: lightColors.background }}>
        <ActivityIndicator color={lightColors.charcoal} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <AppReady />
      </Provider>
    </GestureHandlerRootView>
  );
}
