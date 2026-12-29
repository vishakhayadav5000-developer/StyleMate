import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Chip } from '../../../components/Chip';
import { ClothingTile } from '../../../components/ClothingTile';
import { EmptyState } from '../../../components/EmptyState';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { SearchBar } from '../../../components/SearchBar';
import { ThemedText } from '../../../components/ThemedText';
import { CLOTHING_CATEGORIES, type ClothingCategory } from '../../../models/enums';
import type { RootStackParamList } from '../../../navigation/types';
import { useWardrobe } from '../hooks/useWardrobe';

export function WardrobeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ClothingCategory | 'All'>('All');
  const { uiItems, toggleFavourite } = useWardrobe(query, category);

  return (
    <Screen scroll={false}>
      <ThemedText variant="label" muted>
        Closet
      </ThemedText>
      <ThemedText variant="hero" serif style={styles.title}>
        My wardrobe
      </ThemedText>
      <SearchBar value={query} onChangeText={setQuery} />
      <View style={styles.chips}>
        <Chip label="All" selected={category === 'All'} onPress={() => setCategory('All')} />
        {CLOTHING_CATEGORIES.map((entry) => (
          <Chip key={entry} label={entry} selected={category === entry} onPress={() => setCategory(entry)} />
        ))}
      </View>
      <View style={styles.cta}>
        <PrimaryButton label="Add piece" onPress={() => navigation.navigate('AddEditClothing', {})} />
      </View>
      {uiItems.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          body="Photograph a piece or choose one from your gallery to start building looks."
          actionLabel="Add clothing"
          icon="shirt-outline"
          onAction={() => navigation.navigate('AddEditClothing', {})}
        />
      ) : (
        <FlatList
          data={uiItems}
          keyExtractor={(item) => item.id}
          numColumns={2}
          style={styles.list}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ClothingTile
              item={item}
              width={158}
              onPress={() => navigation.navigate('ClothingDetails', { itemId: item.id })}
              onFavourite={() => toggleFavourite(item.id)}
            />
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginVertical: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16 },
  cta: { marginVertical: 12 },
  list: { flex: 1 },
  grid: { paddingBottom: 40 },
  row: { justifyContent: 'space-between', marginBottom: 16 },
});
