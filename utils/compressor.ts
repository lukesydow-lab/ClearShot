import * as MediaLibrary from 'expo-media-library';
import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';

export type CompressedResult = {
  id: string;
  filename: string;
  originalSize: number;
  compressedSize: number;
};

const BATCH_SIZE = 20;
// Quality 0.85 is visually lossless for most photos
const COMPRESSION_QUALITY = 0.85;

export async function compressAssets(): Promise<CompressedResult[]> {
  const results: CompressedResult[] = [];
  let after: string | undefined;

  while (true) {
    const page = await MediaLibrary.getAssetsAsync({
      first: BATCH_SIZE,
      after,
      mediaType: [MediaLibrary.MediaType.photo],
    });

    for (const asset of page.assets) {
      const assetInfo = await MediaLibrary.getAssetInfoAsync(asset);
      const uri = assetInfo.localUri ?? assetInfo.uri;

      const originalInfo = await FileSystem.getInfoAsync(uri, { size: true });
      const originalSize = (originalInfo as any).size ?? 0;

      const compressed = await ImageManipulator.manipulateAsync(
        uri,
        [],
        {
          format: ImageManipulator.SaveFormat.JPEG,
          compress: COMPRESSION_QUALITY,
        }
      );

      const compressedInfo = await FileSystem.getInfoAsync(compressed.uri, { size: true });
      const compressedSize = (compressedInfo as any).size ?? 0;

      // Only save if we actually reduced the file size
      if (compressedSize < originalSize) {
        await MediaLibrary.createAssetAsync(compressed.uri);
        results.push({
          id: asset.id,
          filename: asset.filename,
          originalSize,
          compressedSize,
        });
      }
    }

    if (!page.hasNextPage) break;
    after = page.endCursor;
  }

  return results;
}
