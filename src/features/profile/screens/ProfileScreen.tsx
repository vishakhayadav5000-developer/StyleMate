import { StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../../components/Card';
import { Chip } from '../../../components/Chip';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import { CLOTHING_CATEGORIES, COLOR_PALETTE, FASHION_STYLES } from '../../../models/enums';
import type { RootStackParamList } from '../../../navigation/types';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { useProfile } from '../hooks/useProfile';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, fonts } = useAppTheme();
  const { profile, stats, save } = useProfile();

  return (
    <Screen>
      <ThemedText variant="label" muted>
        Atelier profile
      </ThemedText>
      <ThemedText variant="hero" serif>
        My style
      </ThemedText>
      <TextInput
        value={profile.displayName}
        onChangeText={(displayName) => save({ displayName })}
        style={[styles.input, { color: colors.text, borderColor: colors.border, fontFamily: fonts.serif }]}
      />
      <TextInput
        value={profile.bio}
        onChangeText={(bio) => save({ bio })}
        multiline
        style={[styles.input, styles.bio, { color: colors.text, borderColor: colors.border, fontFamily: fonts.sans }]}
      />

      <Card style={styles.stats}>
        <ThemedText variant="title" serif>
          Wardrobe
        </ThemedText>
        <ThemedText>
          {stats.itemCount} pieces · {stats.favouriteCount} favourites
        </ThemedText>
        <ThemedText>
          {stats.outfitCount} outfits · {stats.wornThisMonth} worn this month
        </ThemedText>
        {stats.categoryCounts.map((entry) => (
          <ThemedText key={entry.category} muted variant="caption">
            {entry.category}: {entry.count}
          </ThemedText>
        ))}
      </Card>

      <ThemedText variant="label" muted style={styles.label}>
        Preferred styles
      </ThemedText>
      <View style={styles.wrap}>
        {FASHION_STYLES.map((entry) => (
          <Chip
            key={entry}
            label={entry}
            selected={profile.preferredStyles.includes(entry)}
            onPress={() =>
              save({
                preferredStyles: profile.preferredStyles.includes(entry)
                  ? profile.preferredStyles.filter((item) => item !== entry)
                  : [...profile.preferredStyles, entry],
              })
            }
          />
        ))}
      </View>
      <ThemedText variant="label" muted style={styles.label}>
        Favourite colours
      </ThemedText>
      <View style={styles.wrap}>
        {COLOR_PALETTE.map((entry) => (
          <Chip
            key={entry}
            label={entry}
            selected={profile.favouriteColors.includes(entry)}
            onPress={() =>
              save({
                favouriteColors: profile.favouriteColors.includes(entry)
                  ? profile.favouriteColors.filter((item) => item !== entry)
                  : [...profile.favouriteColors, entry],
              })
            }
          />
        ))}
      </View>
      <ThemedText variant="label" muted style={styles.label}>
        Preferred categories
      </ThemedText>
      <View style={styles.wrap}>
        {CLOTHING_CATEGORIES.map((entry) => (
          <Chip
            key={entry}
            label={entry}
            selected={profile.preferredCategories.includes(entry)}
            onPress={() =>
              save({
                preferredCategories: profile.preferredCategories.includes(entry)
                  ? profile.preferredCategories.filter((item) => item !== entry)
                  : [...profile.preferredCategories, entry],
              })
            }
          />
        ))}
      </View>

      <ThemedText variant="label" muted style={styles.label}>
        Theme
      </ThemedText>
      <View style={styles.wrap}>
        <Chip label="Light" selected={profile.themePreference === 'light'} onPress={() => save({ themePreference: 'light' })} />
        <Chip label="Dark" selected={profile.themePreference === 'dark'} onPress={() => save({ themePreference: 'dark' })} />
      </View>

      <PrimaryButton label="Outfit planner" onPress={() => navigation.navigate('Planner')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderRadius: 16, padding: 12, marginTop: 16, fontSize: 22 },
  bio: { fontSize: 15, minHeight: 90, textAlignVertical: 'top' },
  stats: { padding: 18, marginTop: 20, gap: 6 },
  label: { marginTop: 20 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
});
