import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../../components/Card';
import { ClothingTile } from '../../../components/ClothingTile';
import { OutfitPreview } from '../../../components/OutfitPreview';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { SectionHeader } from '../../../components/SectionHeader';
import { ThemedText } from '../../../components/ThemedText';
import type { RootStackParamList } from '../../../navigation/types';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { useHomeDashboard } from '../hooks/useHomeDashboard';

export function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useAppTheme();
  const dashboard = useHomeDashboard();

  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(500)}>
      <ThemedText variant="label" muted>
        StyleMate
      </ThemedText>
      <ThemedText variant="hero" serif style={styles.greeting}>
        {dashboard.greeting}
      </ThemedText>
      <ThemedText muted>A quieter closet. Stronger looks.</ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(80).duration(500)}>
      <Card style={styles.hero}>
        <LinearGradient colors={[colors.charcoal, '#4A3C31']} style={styles.heroInner}>
          <ThemedText variant="label" style={{ color: colors.gold }}>
            Today’s look
          </ThemedText>
          {dashboard.todayLook ? (
            <>
              <ThemedText variant="title" serif style={{ color: colors.ivory, marginVertical: 8 }}>
                {dashboard.todayLook.title}
              </ThemedText>
              <ThemedText style={{ color: colors.beige }}>{dashboard.todayLook.rationale}</ThemedText>
              <View style={styles.heroPhotos}>
                {dashboard.todayLook.pieces.slice(0, 3).map((piece) => (
                  <Image key={piece.id} source={{ uri: piece.imageUri }} style={styles.heroPhoto} />
                ))}
              </View>
              <PrimaryButton
                label="Open look"
                tone="onDark"
                onPress={() => navigation.navigate('OutfitDetails', { outfitId: dashboard.todayLook!.id })}
              />
            </>
          ) : (
            <>
              <ThemedText variant="title" serif style={{ color: colors.ivory, marginVertical: 8 }}>
                Let the closet speak
              </ThemedText>
              <ThemedText style={{ color: colors.beige, marginBottom: 16 }}>
                Generate an AI outfit from the pieces you already own.
              </ThemedText>
              <PrimaryButton
                label="Ask the stylist"
                tone="onDark"
                onPress={() => navigation.navigate('Tabs', { screen: 'Stylist' })}
              />
            </>
          )}
        </LinearGradient>
      </Card>
      </Animated.View>

      {dashboard.weather ? (
        <Card
          style={styles.weather}
          onPress={() => navigation.navigate('Tabs', { screen: 'Stylist' })}
        >
          <ThemedText variant="label" muted>
            Weather edit
          </ThemedText>
          <ThemedText variant="title" serif>
            {dashboard.weather.condition} · {dashboard.weather.temperatureLabel}
          </ThemedText>
          <ThemedText muted>{dashboard.weather.summary}</ThemedText>
          {dashboard.weatherLook ? (
            <View style={{ marginTop: 12 }}>
              <OutfitPreview outfit={dashboard.weatherLook} />
            </View>
          ) : null}
        </Card>
      ) : null}

      <SectionHeader
        title="Recently added"
        actionLabel="Wardrobe"
        onAction={() => navigation.navigate('Tabs', { screen: 'Wardrobe' })}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dashboard.recents.map((item) => (
          <ClothingTile
            key={item.id}
            item={item}
            onPress={() => navigation.navigate('ClothingDetails', { itemId: item.id })}
          />
        ))}
      </ScrollView>

      <SectionHeader
        title="Favourite outfits"
        actionLabel="Planner"
        onAction={() => navigation.navigate('Planner')}
      />
      {dashboard.favouriteOutfits.length === 0 ? (
        <ThemedText muted>Save a stylist look to keep it close.</ThemedText>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {dashboard.favouriteOutfits.map((outfit) => (
            <Card
              key={outfit.id}
              style={styles.favCard}
              onPress={() => navigation.navigate('OutfitDetails', { outfitId: outfit.id })}
            >
              <View style={{ padding: 14 }}>
                <OutfitPreview outfit={outfit} />
              </View>
            </Card>
          ))}
        </ScrollView>
      )}

      <SectionHeader title="Occasion inspiration" />
      <View style={styles.occasionRow}>
        {dashboard.occasionInspiration.map((entry) => (
          <Pressable
            key={entry.occasion}
            onPress={() => navigation.navigate('Tabs', { screen: 'Stylist', params: { occasion: entry.occasion } })}
            style={[styles.occasion, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <ThemedText variant="subtitle">{entry.occasion}</ThemedText>
            <ThemedText muted variant="caption">
              {entry.look?.pieces[0]?.title ?? 'Build a look'}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <View style={styles.actions}>
        <PrimaryButton label="Add clothing" tone="ghost" onPress={() => navigation.navigate('AddEditClothing', {})} />
        <PrimaryButton label="Generate AI outfit" onPress={() => navigation.navigate('Tabs', { screen: 'Stylist' })} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  greeting: { marginTop: 8, marginBottom: 6 },
  hero: { marginTop: 24 },
  heroInner: { padding: 22 },
  heroPhotos: { flexDirection: 'row', gap: 8, marginVertical: 16 },
  heroPhoto: { width: 72, height: 92, borderRadius: 12 },
  weather: { marginTop: 16, padding: 18 },
  favCard: { width: 260, marginRight: 12 },
  occasionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  occasion: {
    width: '48%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  actions: { marginTop: 28, gap: 12 },
});
