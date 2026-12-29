import { Alert, Image, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../../components/Card';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import { toDateKey } from '../../../utils/date';
import type { RootStackParamList } from '../../../navigation/types';
import { usePlanner } from '../../planner/hooks/usePlanner';

export function OutfitDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, 'OutfitDetails'>>();
  const { outfitById, toggleFavourite, assignToDate, markWorn, deleteOutfit } = usePlanner();
  const outfit = outfitById(params.outfitId);

  if (!outfit) {
    return (
      <Screen>
        <ThemedText>This look is not saved yet.</ThemedText>
      </Screen>
    );
  }

  return (
    <Screen>
      <ThemedText variant="label" muted>
        {outfit.source === 'ai' ? 'AI combination' : 'Custom combination'}
      </ThemedText>
      <ThemedText variant="hero" serif>
        {outfit.title}
      </ThemedText>
      <ThemedText muted>
        {outfit.caption} · {outfit.weather}
      </ThemedText>
      <ThemedText style={styles.rationale}>{outfit.rationale}</ThemedText>
      <View style={styles.pieces}>
        {outfit.pieces.map((piece) => (
          <Card key={piece.id} onPress={() => navigation.navigate('ClothingDetails', { itemId: piece.id })}>
            <Image source={{ uri: piece.imageUri }} style={styles.pieceImage} />
            <View style={styles.pieceCopy}>
              <ThemedText>{piece.title}</ThemedText>
              <ThemedText muted variant="caption">
                {piece.subtitle}
              </ThemedText>
            </View>
          </Card>
        ))}
      </View>
      <View style={styles.actions}>
        <PrimaryButton
          label={outfit.isFavourite ? 'Remove from favourites' : 'Save as favourite'}
          onPress={() => toggleFavourite(outfit.id)}
        />
        <PrimaryButton
          label="Wear today"
          tone="ghost"
          onPress={() => {
            assignToDate(outfit.id, toDateKey());
            markWorn(outfit.id);
            navigation.navigate('Planner');
          }}
        />
        <PrimaryButton label="Open planner" tone="ghost" onPress={() => navigation.navigate('Planner')} />
        <PrimaryButton
          label="Delete look"
          tone="ghost"
          onPress={() =>
            Alert.alert('Delete look', 'Remove this combination?', [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                  deleteOutfit(outfit.id);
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
  rationale: { marginTop: 12, marginBottom: 18 },
  pieces: { gap: 10 },
  pieceImage: { width: '100%', height: 180 },
  pieceCopy: { padding: 12 },
  actions: { marginTop: 20, gap: 10 },
});
