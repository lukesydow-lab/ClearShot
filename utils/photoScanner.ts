import * as MediaLibrary from 'expo-media-library';
import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';

export type ScannedPhoto = {
  id: string;
  uri: string;
  reason: 'blurry' | 'off-frame';
  score: number;
};

export type ScanResults = {
  blurryPhotos: ScannedPhoto[];
  offFramePhotos: ScannedPhoto[];
};

const BATCH_SIZE = 50;

/**
 * Estimates a blur score for an image using a lightweight
 * pixel-variance heuristic on a downsampled version.
 * Lower score = more blurry.
 */
async function estimateBlurScore(uri: string): Promise<number> {
  // Downsample to 64x64 for fast processing
  const small = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 64, height: 64 } }],
    { format: ImageManipulator.SaveFormat.JPEG, compress: 0.5 }
  );

  const info = await FileSystem.getInfoAsync(small.uri, { size: true });
  // File size of a downsampled JPEG correlates with detail/sharpness.
  // Blurry images compress much smaller (fewer high-frequency components).
  return (info as any).size ?? 0;
}

/**
 * Detects if a photo is likely off-frame by checking
 * whether a large portion of the image is a single solid color.
 */
async function isOffFrame(uri: string): Promise<boolean> {
  const small = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 32, height: 32 } }],
    { format: ImageManipulator.SaveFormat.JPEG, compress: 0.3 }
  );
  const info = await FileSystem.getInfoAsync(small.uri, { size: true });
  // Very small file size at 32x32 = nearly uniform color = off-frame
  return ((info as any).size ?? 999) < 800;
}

export async function scanPhotos(
  onProgress: (progress: number) => void
): Promise<ScanResults> {
  const blurryPhotos: ScannedPhoto[] = [];
  const offFramePhotos: ScannedPhoto[] = [];

  // Count total assets
  const countResult = await MediaLibrary.getAssetsAsync({ first: 1 });
  const total = countResult.totalCount;

  let after: string | undefined;
  let processed = 0;

  // Blur threshold: adjust based on settings (hardcoded as medium here)
  // A 64x64 JPEG of a sharp image is typically > 2000 bytes
  const BLUR_THRESHOLD = 1800;

  while (true) {
    const page = await MediaLibrary.getAssetsAsync({
      first: BATCH_SIZE,
      after,
      mediaType: [MediaLibrary.MediaType.photo],
      sortBy: MediaLibrary.SortBy.creationTime,
    });

    for (const asset of page.assets) {
      const assetInfo = await MediaLibrary.getAssetInfoAsync(asset);
      const uri = assetInfo.localUri ?? assetInfo.uri;

      const [blurScore, offFrame] = await Promise.all([
        estimateBlurScore(uri),
        isOffFrame(uri),
      ]);

      if (offFrame) {
        offFramePhotos.push({ id: asset.id, uri, reason: 'off-frame', score: blurScore });
      } else if (blurScore < BLUR_THRESHOLD) {
        blurryPhotos.push({ id: asset.id, uri, reason: 'blurry', score: blurScore });
      }

      processed++;
      onProgress(processed / total);
    }

    if (!page.hasNextPage) break;
    after = page.endCursor;
  }

  return { blurryPhotos, offFramePhotos };
}
