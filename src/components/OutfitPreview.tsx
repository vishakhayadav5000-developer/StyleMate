import { Image, StyleSheet, View } from 'react-native';
import type { OutfitUiModel } from '../mappers/outfitMapper';
import { useAppTheme } from '../theme/ThemeProvider';
import { ThemedText } from './ThemedText';

type Props = {
  outfit: OutfitUiModel;
};

export function OutfitPreview({ outfit }: Props) {
  const { colors } = useAppTheme();
  const images = outfit.pieces.slice(0, 3);

  return (
    <View>
      <View style={styles.stack}>
        {images.map((piece, index) => (
          <Image
            key={piece.id}
            source={{ uri: piece.imageUri }}
            style={[
              styles.photo,
              {
                marginLeft: index === 0 ? 0 : -28,
                zIndex: images.length - index,
                borderColor: colors.card,
              },
            ]}
          />
        ))}
      </View>
      <ThemedText variant="subtitle">{outfit.title}</ThemedText>
      <ThemedText muted variant="caption">
        {outfit.caption}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { flexDirection: 'row', marginBottom: 12, alignItems: 'center' },
  photo: {
    width: 86,
    height: 108,
    borderRadius: 16,
    borderWidth: 3,
  },
});
