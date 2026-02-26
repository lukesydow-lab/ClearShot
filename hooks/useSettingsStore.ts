import { create } from 'zustand';

type BlurThreshold = 'low' | 'medium' | 'high';
type CompressionQuality = 'max' | 'balanced' | 'small';

type SettingsStore = {
  blurThreshold: BlurThreshold;
  setBlurThreshold: (v: BlurThreshold) => void;
  includeVideos: boolean;
  setIncludeVideos: (v: boolean) => void;
  includeCloudPhotos: boolean;
  setIncludeCloudPhotos: (v: boolean) => void;
  compressionQuality: CompressionQuality;
  setCompressionQuality: (v: CompressionQuality) => void;
};

export const useSettingsStore = create<SettingsStore>((set) => ({
  blurThreshold: 'medium',
  setBlurThreshold: (blurThreshold) => set({ blurThreshold }),
  includeVideos: false,
  setIncludeVideos: (includeVideos) => set({ includeVideos }),
  includeCloudPhotos: true,
  setIncludeCloudPhotos: (includeCloudPhotos) => set({ includeCloudPhotos }),
  compressionQuality: 'balanced',
  setCompressionQuality: (compressionQuality) => set({ compressionQuality }),
}));
