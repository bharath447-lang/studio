import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const allImages: ImagePlaceholder[] = data.placeholderImages;

export const placeholderImages = new Map<string, ImagePlaceholder>(
  allImages.map(image => [image.id, image])
);
