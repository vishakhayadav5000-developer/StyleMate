import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';
import { createId } from '../../utils/id';

async function persistLocalCopy(uri: string): Promise<string> {
  try {
    const wardrobeDir = new Directory(Paths.document, 'wardrobe');
    if (!wardrobeDir.exists) {
      wardrobeDir.create();
    }
    const extension = uri.split('.').pop()?.split('?')[0] ?? 'jpg';
    const destination = new File(wardrobeDir, `${createId('img')}.${extension}`);
    const source = new File(uri);
    await source.copy(destination);
    return destination.uri;
  } catch {
    return uri;
  }
}

export async function pickFromGallery(): Promise<string | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    Alert.alert('Photos needed', 'StyleMate needs photo library access to add wardrobe pieces.');
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [3, 4],
    quality: 0.85,
  });

  if (result.canceled || !result.assets[0]?.uri) {
    return null;
  }

  return persistLocalCopy(result.assets[0].uri);
}

export async function captureWithCamera(): Promise<string | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    Alert.alert('Camera needed', 'StyleMate needs camera access to photograph clothing.');
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [3, 4],
    quality: 0.85,
  });

  if (result.canceled || !result.assets[0]?.uri) {
    return null;
  }

  return persistLocalCopy(result.assets[0].uri);
}
