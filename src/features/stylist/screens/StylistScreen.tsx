import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Card } from '../../../components/Card';
import { Chip } from '../../../components/Chip';
import { EmptyState } from '../../../components/EmptyState';
import { OutfitPreview } from '../../../components/OutfitPreview';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import { COLOR_PALETTE, FASHION_STYLES, OCCASIONS, WEATHER_CONDITIONS, type ColorName, type FashionStyle, type Occasion, type WeatherCondition } from '../../../models/enums';
import type { RootStackParamList, TabParamList } from '../../../navigation/types';
import { usePlanner } from '../../planner/hooks/usePlanner';
import { useProfile } from '../../profile/hooks/useProfile';
import { useStylist } from '../hooks/useStylist';

export function StylistScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<BottomTabScreenProps<TabParamList, 'Stylist'>['route']>();
  const { profile } = useProfile();
  const { saveGenerated } = usePlanner();
  const { loading, looks, rawLooks, requestLooks } = useStylist();
  const [occasion, setOccasion] = useState<Occasion>(route.params?.occasion ?? 'Casual');
  const [weather, setWeather] = useState<WeatherCondition>('Mild');
  const [style, setStyle] = useState<FashionStyle>(profile.preferredStyles[0] ?? 'Classic');
  const [colors, setColors] = useState<ColorName[]>(profile.favouriteColors.slice(0, 3));

  useEffect(() => {
    if (route.params?.occasion) {
      setOccasion(route.params.occasion);
    }
  }, [route.params?.occasion]);

  const toggleColor = (color: ColorName) => {
    setColors((current) =>
      current.includes(color) ? current.filter((entry) => entry !== color) : [...current, color],
    );
  };

  const run = () =>
    requestLooks({
      occasion,
      weather,
      preferred_colors: colors,
      style,
    });

  return (
    <Screen>
      <ThemedText variant="label" muted>
        Atelier
      </ThemedText>
      <ThemedText variant="hero" serif>
        AI stylist
      </ThemedText>
      <ThemedText muted style={styles.lead}>
        Looks are composed from your own wardrobe, then ranked for weather, colour and occasion.
      </ThemedText>

      <ThemedText variant="label" muted>
        Occasion
      </ThemedText>
      <View style={styles.wrap}>
        {OCCASIONS.map((entry) => (
          <Chip key={entry} label={entry} selected={occasion === entry} onPress={() => setOccasion(entry)} />
        ))}
      </View>
      <ThemedText variant="label" muted>
        Weather
      </ThemedText>
      <View style={styles.wrap}>
        {WEATHER_CONDITIONS.map((entry) => (
          <Chip key={entry} label={entry} selected={weather === entry} onPress={() => setWeather(entry)} />
        ))}
      </View>
      <ThemedText variant="label" muted>
        Style
      </ThemedText>
      <View style={styles.wrap}>
        {FASHION_STYLES.map((entry) => (
          <Chip key={entry} label={entry} selected={style === entry} onPress={() => setStyle(entry)} />
        ))}
      </View>
      <ThemedText variant="label" muted>
        Preferred colours
      </ThemedText>
      <View style={styles.wrap}>
        {COLOR_PALETTE.map((entry) => (
          <Chip key={entry} label={entry} selected={colors.includes(entry)} onPress={() => toggleColor(entry)} />
        ))}
      </View>

      <View style={styles.actions}>
        <PrimaryButton label={loading ? 'Composing…' : 'Request look'} onPress={() => void run()} />
        <PrimaryButton label="Regenerate" tone="ghost" onPress={() => void run()} />
      </View>

      {looks.length === 0 && !loading ? (
        <EmptyState
          title="No look yet"
          body="Choose an occasion and let StyleMate assemble combinations from the closet."
          actionLabel="Generate"
          onAction={() => void run()}
        />
      ) : (
        looks.map((look, index) => (
          <Card key={look.id} style={styles.look}>
            <View style={{ padding: 16 }}>
              <OutfitPreview outfit={look} />
              <ThemedText muted style={{ marginVertical: 10 }}>
                {look.rationale}
              </ThemedText>
              <PrimaryButton
                label="Save favourite combination"
                onPress={() => {
                  const dto = rawLooks[index];
                  if (dto) {
                    saveGenerated({ ...dto, is_favourite: true });
                    navigation.navigate('OutfitDetails', { outfitId: dto.id });
                  }
                }}
              />
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginVertical: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10, marginTop: 8 },
  actions: { gap: 10, marginBottom: 20 },
  look: { marginBottom: 14 },
});
