import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../../components/Card';
import { EmptyState } from '../../../components/EmptyState';
import { OutfitPreview } from '../../../components/OutfitPreview';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { SectionHeader } from '../../../components/SectionHeader';
import { ThemedText } from '../../../components/ThemedText';
import { OCCASIONS } from '../../../models/enums';
import type { RootStackParamList } from '../../../navigation/types';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { formatDisplayDate, isToday, weekDateKeys } from '../../../utils/date';
import { usePlanner } from '../hooks/usePlanner';

export function PlannerScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors } = useAppTheme();
  const { outfits, wornOutfits, outfitForDate, assignToDate, outfitsByOccasion } = usePlanner();
  const days = weekDateKeys();

  return (
    <Screen>
      <ThemedText variant="label" muted>
        Calendar
      </ThemedText>
      <ThemedText variant="hero" serif>
        Outfit planner
      </ThemedText>
      <ThemedText muted style={{ marginBottom: 16 }}>
        Assign a saved look to the week, then mark it as worn when you live in it.
      </ThemedText>

      <View style={styles.week}>
        {days.map((date) => {
          const planned = outfitForDate(date);
          return (
            <Pressable
              key={date}
              onPress={() => {
                if (outfits[0]) {
                  assignToDate(outfits[0].id, date);
                }
              }}
              style={[
                styles.day,
                {
                  backgroundColor: isToday(date) ? colors.charcoal : colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <ThemedText style={{ color: isToday(date) ? colors.inverse : colors.text }} variant="caption">
                {formatDisplayDate(date)}
              </ThemedText>
              <ThemedText
                numberOfLines={2}
                style={{ color: isToday(date) ? colors.beige : colors.muted }}
                variant="caption"
              >
                {planned?.title ?? 'Open'}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
      <ThemedText muted variant="caption">
        Tap a day to place your latest saved look. Open a look to wear it today instead.
      </ThemedText>

      <PrimaryButton label="Create custom combination" onPress={() => navigation.navigate('CreateOutfit')} />

      <SectionHeader title="Saved looks" />
      {outfits.length === 0 ? (
        <EmptyState
          title="No saved outfits"
          body="Generate a stylist look or compose one by hand."
          actionLabel="AI stylist"
          onAction={() => navigation.navigate('Tabs', { screen: 'Stylist' })}
        />
      ) : (
        outfits.map((outfit) => (
          <Card key={outfit.id} style={styles.card} onPress={() => navigation.navigate('OutfitDetails', { outfitId: outfit.id })}>
            <View style={{ padding: 14 }}>
              <OutfitPreview outfit={outfit} />
            </View>
          </Card>
        ))
      )}

      <SectionHeader title="By occasion" />
      {OCCASIONS.map((occasion) => (
        <View key={occasion} style={styles.occasionBlock}>
          <ThemedText variant="subtitle">{occasion}</ThemedText>
          <ThemedText muted variant="caption">
            {outfitsByOccasion(occasion).length} saved
          </ThemedText>
        </View>
      ))}

      <SectionHeader title="Previously worn" />
      {wornOutfits.length === 0 ? (
        <ThemedText muted>Nothing marked as worn yet.</ThemedText>
      ) : (
        wornOutfits.map((outfit) => (
          <ThemedText key={outfit.id}>
            {outfit.title} · {outfit.wornDates.join(', ')}
          </ThemedText>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  day: { width: '31%', minHeight: 78, borderRadius: 16, borderWidth: 1, padding: 10 },
  card: { marginBottom: 12 },
  occasionBlock: { marginBottom: 8 },
});
