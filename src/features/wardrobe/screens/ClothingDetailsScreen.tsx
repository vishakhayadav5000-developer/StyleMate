import { Alert, Image, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../../components/Card';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import type { RootStackParamList } from '../../../navigation/types';
import { useWardrobe } from '../hooks/useWardrobe';

export function ClothingDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, 'ClothingDetails'>>();
  const { getById, toggleFavourite, deleteItem } = useWardrobe();
  const item = getById(params.itemId);

  if (!item) {
    return (
      <Screen>
        <ThemedText>This piece is no longer in the closet.</ThemedText>
      </Screen>
    );
  }

  return (
    <Screen>
      <Image source={{ uri: item.imageUri }} style={styles.image} />
      <ThemedText variant="hero" serif style={styles.name}>
        {item.name}
      </ThemedText>
      <ThemedText muted>
        {item.brand || 'Unbranded'} · {item.color} · {item.category}
      </ThemedText>
      <Card style={styles.meta}>
        <ThemedText>Season: {item.season}</ThemedText>
        <ThemedText>Style: {item.style}</ThemedText>
        {item.notes ? <ThemedText muted>{item.notes}</ThemedText> : null}
      </Card>
      <View style={styles.actions}>
        <PrimaryButton
          label={item.isFavourite ? 'Remove favourite' : 'Mark favourite'}
          tone="ghost"
          onPress={() => toggleFavourite(item.id)}
        />
        <PrimaryButton label="Edit" onPress={() => navigation.navigate('AddEditClothing', { itemId: item.id })} />
        <PrimaryButton
          label="Delete"
          tone="ghost"
          onPress={() =>
            Alert.alert('Delete piece', 'Remove this item from the wardrobe?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                  deleteItem(item.id);
                  navigation.goBack();
                },
              },
            ])
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 420, borderRadius: 28, marginTop: 8 },
  name: { marginTop: 18 },
  meta: { marginTop: 18, padding: 18, gap: 8 },
  actions: { marginTop: 20, gap: 10 },
});
