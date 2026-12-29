import type { ClothingWriteDto } from '../../../api/types/clothing';
import { captureWithCamera, pickFromGallery } from '../../../services/image/imagePickerService';

export const wardrobeService = {
  pickImage: pickFromGallery,
  captureImage: captureWithCamera,
  toWriteDto(
    values: Omit<ClothingWriteDto, 'image_uri'> & { imageUri: string },
  ): ClothingWriteDto {
    return {
      name: values.name,
      category: values.category,
      color: values.color,
      brand: values.brand,
      season: values.season,
      style: values.style,
      image_uri: values.imageUri,
      notes: values.notes,
    };
  },
};
