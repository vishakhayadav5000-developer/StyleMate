import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Chip } from '../../../components/Chip';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { Screen } from '../../../components/Screen';
import { ThemedText } from '../../../components/ThemedText';
import {
  CLOTHING_CATEGORIES,
  COLOR_PALETTE,
  FASHION_STYLES,
  SEASONS,
  type ClothingCategory,
  type ColorName,
  type FashionStyle,
  type Season,
} from '../../../models/enums';
import type { RootStackParamList } from '../../../navigation/types';
import { captureWithCamera, pickFromGallery } from '../../../services/image/imagePickerService';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { useWardrobe } from '../hooks/useWardrobe';

const schema = Yup.object({
  name: Yup.string().trim().required('Give this piece a name'),
  category: Yup.string().required(),
  color: Yup.string().required(),
  brand: Yup.string(),
  season: Yup.string().required(),
  style: Yup.string().required(),
  imageUri: Yup.string().required('Add a photo'),
  notes: Yup.string(),
});

export function AddEditClothingScreen() {
  const { colors, fonts } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { params } = useRoute<RouteProp<RootStackParamList, 'AddEditClothing'>>();
  const { getById, saveItem } = useWardrobe();
  const existing = params.itemId ? getById(params.itemId) : undefined;

  return (
    <Screen>
      <ThemedText variant="hero" serif>
        {existing ? 'Edit piece' : 'New piece'}
      </ThemedText>
      <Formik
        validationSchema={schema}
        initialValues={{
          name: existing?.name ?? '',
          category: existing?.category ?? 'Tops',
          color: existing?.color ?? 'Ivory',
          brand: existing?.brand ?? '',
          season: existing?.season ?? 'All',
          style: existing?.style ?? 'Classic',
          imageUri: existing?.imageUri ?? '',
          notes: existing?.notes ?? '',
        }}
        onSubmit={(values) => {
          const id = saveItem(
            {
              name: values.name.trim(),
              category: values.category as ClothingCategory,
              color: values.color as ColorName,
              brand: values.brand.trim(),
              season: values.season as Season,
              style: values.style as FashionStyle,
              image_uri: values.imageUri,
              notes: values.notes.trim(),
            },
            existing?.id,
          );
          navigation.replace('ClothingDetails', { itemId: id });
        }}
      >
        {({ values, errors, handleChange, setFieldValue, handleSubmit }) => (
          <View style={styles.form}>
            <Pressable
              style={[styles.photo, { backgroundColor: colors.beige }]}
              onPress={async () => {
                const uri = await pickFromGallery();
                if (uri) {
                  void setFieldValue('imageUri', uri);
                }
              }}
            >
              {values.imageUri ? (
                <Image source={{ uri: values.imageUri }} style={styles.preview} />
              ) : (
                <ThemedText>Tap to add a photo</ThemedText>
              )}
            </Pressable>
            <View style={styles.row}>
              <PrimaryButton
                label="Gallery"
                tone="ghost"
                onPress={async () => {
                  const uri = await pickFromGallery();
                  if (uri) {
                    void setFieldValue('imageUri', uri);
                  }
                }}
              />
              <PrimaryButton
                label="Camera"
                tone="ghost"
                onPress={async () => {
                  const uri = await captureWithCamera();
                  if (uri) {
                    void setFieldValue('imageUri', uri);
                  }
                }}
              />
            </View>
            {errors.imageUri ? <ThemedText style={{ color: colors.danger }}>{errors.imageUri}</ThemedText> : null}

            <TextInput
              value={values.name}
              onChangeText={handleChange('name')}
              placeholder="Name"
              placeholderTextColor={colors.muted}
              style={[styles.input, { color: colors.text, borderColor: colors.border, fontFamily: fonts.sans }]}
            />
            {errors.name ? <ThemedText style={{ color: colors.danger }}>{errors.name}</ThemedText> : null}
            <TextInput
              value={values.brand}
              onChangeText={handleChange('brand')}
              placeholder="Brand"
              placeholderTextColor={colors.muted}
              style={[styles.input, { color: colors.text, borderColor: colors.border, fontFamily: fonts.sans }]}
            />
            <ThemedText variant="label" muted>
              Category
            </ThemedText>
            <View style={styles.wrap}>
              {CLOTHING_CATEGORIES.map((entry) => (
                <Chip key={entry} label={entry} selected={values.category === entry} onPress={() => setFieldValue('category', entry)} />
              ))}
            </View>
            <ThemedText variant="label" muted>
              Color
            </ThemedText>
            <View style={styles.wrap}>
              {COLOR_PALETTE.map((entry) => (
                <Chip key={entry} label={entry} selected={values.color === entry} onPress={() => setFieldValue('color', entry)} />
              ))}
            </View>
            <ThemedText variant="label" muted>
              Season
            </ThemedText>
            <View style={styles.wrap}>
              {SEASONS.map((entry) => (
                <Chip key={entry} label={entry} selected={values.season === entry} onPress={() => setFieldValue('season', entry)} />
              ))}
            </View>
            <ThemedText variant="label" muted>
              Style
            </ThemedText>
            <View style={styles.wrap}>
              {FASHION_STYLES.map((entry) => (
                <Chip key={entry} label={entry} selected={values.style === entry} onPress={() => setFieldValue('style', entry)} />
              ))}
            </View>
            <TextInput
              value={values.notes}
              onChangeText={handleChange('notes')}
              placeholder="Notes"
              placeholderTextColor={colors.muted}
              multiline
              style={[styles.input, styles.notes, { color: colors.text, borderColor: colors.border, fontFamily: fonts.sans }]}
            />
            <PrimaryButton label={existing ? 'Save changes' : 'Add to wardrobe'} onPress={() => handleSubmit()} />
          </View>
        )}
      </Formik>
    </Screen>
  );
}

const styles = StyleSheet.create({
  form: { marginTop: 18, gap: 12 },
  photo: { height: 280, borderRadius: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  preview: { width: '100%', height: '100%' },
  row: { flexDirection: 'row', gap: 10 },
  input: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  notes: { minHeight: 90, textAlignVertical: 'top' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
});
