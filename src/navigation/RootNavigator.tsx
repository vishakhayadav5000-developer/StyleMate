import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AddEditClothingScreen } from '../features/wardrobe/screens/AddEditClothingScreen';
import { ClothingDetailsScreen } from '../features/wardrobe/screens/ClothingDetailsScreen';
import { CreateOutfitScreen } from '../features/planner/screens/CreateOutfitScreen';
import { OutfitDetailsScreen } from '../features/stylist/screens/OutfitDetailsScreen';
import { PlannerScreen } from '../features/planner/screens/PlannerScreen';
import { useAppTheme } from '../theme/ThemeProvider';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { colors, isDark, fonts } = useAppTheme();
  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.charcoal,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.charcoal,
          headerTitleStyle: { fontFamily: fonts.serif, fontSize: 18 },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="ClothingDetails" component={ClothingDetailsScreen} options={{ title: 'Piece' }} />
        <Stack.Screen
          name="AddEditClothing"
          component={AddEditClothingScreen}
          options={{ title: 'Add clothing' }}
        />
        <Stack.Screen name="OutfitDetails" component={OutfitDetailsScreen} options={{ title: 'Look' }} />
        <Stack.Screen name="Planner" component={PlannerScreen} options={{ title: 'Planner' }} />
        <Stack.Screen name="CreateOutfit" component={CreateOutfitScreen} options={{ title: 'Custom look' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
