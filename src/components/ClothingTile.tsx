import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ClothingUiModel } from '../mappers/clothingMapper';
import { useAppTheme } from '../theme/ThemeProvider';
import { ThemedText } from './ThemedText';

type Props = {
  item: ClothingUiModel;
  onPress?: () => void;
  onFavourite?: () => void;
  width?: number;
};

export function ClothingTile({ item, onPress, onFavourite, width = 156 }: Props) {
  const { colors } = useAppTheme();

  return (
    <Pressable onPress={onPress} style={[styles.wrap, { width }]}>
      <View style={[styles.imageWrap, { backgroundColor: colors.beige }]}>
        <Image source={{ uri: item.imageUri }} style={styles.image} />
        {onFavourite ? (
          <Pressable onPress={onFavourite} style={styles.heart} hitSlop={8}>
            <Ionicons name={item.isFavourite ? 'heart' : 'heart-outline'} size={18} color={colors.ivory} />
          </Pressable>
        ) : null}
      </View>
      <ThemedText numberOfLines={1} variant="subtitle">
        {item.title}
      </ThemedText>
      <ThemedText muted numberOfLines={1} variant="caption">
        {item.subtitle}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { marginRight: 12, gap: 6 },
  imageWrap: {
    height: 200,
    borderRadius: 18,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(44,36,28,0.35)',
    borderRadius: 999,
    padding: 6,
  },
});
