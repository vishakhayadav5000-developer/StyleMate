import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Chip } from '../../../components/Chip';
import { ClothingTile } from '../../../components/ClothingTile';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import { OCCASIONS, type Occasion } from '../../../models/enums';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { useWardrobe } from '../../wardrobe/hooks/useWardrobe';
import { usePlanner } from '../hooks/usePlanner';

export function CreateOutfitScreen() {
  const navigation = useNavigation();
  const { colors, fonts } = useAppTheme();
  const { uiItems } = useWardrobe();
  const { saveCustom } = usePlanner();
  const [name, setName] = useState('Evening edit');
  const [occasion, setOccasion] = useState<Occasion>('Casual');
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((current) => (current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]));
  };

  return (
    <Screen>
      <ThemedText variant="hero" serif>
        Custom combination
      </ThemedText>
      <TextInput
        value={name}
        onChangeText={setName}
        style={[styles.input, { color: colors.text, borderColor: colors.border, fontFamily: fonts.sans }]}
      />
      <View style={styles.wrap}>
        {OCCASIONS.map((entry) => (
          <Chip key={entry} label={entry} selected={occasion === entry} onPress={() => setOccasion(entry)} />
        ))}
      </View>
      <ThemedText muted style={{ marginBottom: 12 }}>
        Select pieces from the wardrobe.
      </ThemedText>
      <View style={styles.grid}>
        {uiItems.map((item) => (
          <View key={item.id} style={{ opacity: selected.includes(item.id) ? 1 : 0.55 }}>
            <ClothingTile item={item} width={150} onPress={() => toggle(item.id)} />
          </View>
        ))}
      </View>
      <PrimaryButton
        label="Save combination"
        onPress={() => {
          if (selected.length < 2 || !name.trim()) {
            return;
          }
          saveCustom(name.trim(), selected, occasion);
          navigation.goBack();
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderRadius: 16, padding: 12, marginVertical: 16, fontSize: 16 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
});
