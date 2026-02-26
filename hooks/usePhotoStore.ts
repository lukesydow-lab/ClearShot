import { create } from 'zustand';
import { ScannedPhoto, ScanResults } from '@/utils/photoScanner';

type PhotoStore = {
  blurryPhotos: ScannedPhoto[];
  offFramePhotos: ScannedPhoto[];
  setResults: (results: ScanResults) => void;
  clearResults: () => void;
};

export const usePhotoStore = create<PhotoStore>((set) => ({
  blurryPhotos: [],
  offFramePhotos: [],
  setResults: (results) =>
    set({
      blurryPhotos: results.blurryPhotos,
      offFramePhotos: results.offFramePhotos,
    }),
  clearResults: () => set({ blurryPhotos: [], offFramePhotos: [] }),
}));
