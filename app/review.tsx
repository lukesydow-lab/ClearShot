import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { useRouter } from 'expo-router';
import { usePhotoStore } from '@/hooks/usePhotoStore';

export default function ReviewScreen() {
  const router = useRouter();
  const { blurryPhotos, offFramePhotos, clearResults } = usePhotoStore();
  const allPhotos = [...blurryPhotos, ...offFramePhotos];
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(allPhotos.map((p) => p.id)));
  const clearAll = () => setSelected(new Set());

  const handleDelete = async () => {
    if (selected.size === 0) return;

    Alert.alert(
      'Delete Photos',
      `Permanently delete ${selected.size} photo${selected.size > 1 ? 's' : ''}? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await MediaLibrary.deleteAssetsAsync([...selected]);
              clearResults();
              router.back();
            } catch {
              Alert.alert('Error', 'Could not delete some photos.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TouchableOpacity onPress={selectAll}>
          <Text style={styles.toolbarBtn}>Select All</Text>
        </TouchableOpacity>
        <Text style={styles.toolbarCount}>{selected.size} selected</Text>
        <TouchableOpacity onPress={clearAll}>
          <Text style={styles.toolbarBtn}>Clear</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={allPhotos}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.photoCell, selected.has(item.id) && styles.photoCellSelected]}
            onPress={() => toggleSelect(item.id)}
          >
            <Image source={{ uri: item.uri }} style={styles.photo} />
            {selected.has(item.id) && (
              <View style={styles.checkOverlay}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
            )}
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>
                {item.reason === 'blurry' ? '🌫' : '📐'}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={[styles.deleteButton, selected.size === 0 && styles.deleteButtonDisabled]}
        onPress={handleDelete}
        disabled={selected.size === 0}
      >
        <Text style={styles.deleteButtonText}>
          Delete {selected.size > 0 ? `${selected.size} Photo${selected.size > 1 ? 's' : ''}` : ''}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  toolbarBtn: { color: '#6c63ff', fontSize: 14, fontWeight: '600' },
  toolbarCount: { color: '#fff', fontSize: 14 },
  photoCell: { flex: 1 / 3, aspectRatio: 1, margin: 1 },
  photoCellSelected: { opacity: 0.6 },
  photo: { width: '100%', height: '100%' },
  checkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(108,99,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: { color: '#fff', fontSize: 24, fontWeight: '700' },
  tagBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 6,
    padding: 2,
  },
  tagText: { fontSize: 12 },
  deleteButton: {
    margin: 16,
    backgroundColor: '#ff4d4d',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  deleteButtonDisabled: { opacity: 0.3 },
  deleteButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
