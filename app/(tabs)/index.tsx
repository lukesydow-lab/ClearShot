import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { useRouter } from 'expo-router';
import { usePhotoStore } from '@/hooks/usePhotoStore';
import { scanPhotos } from '@/utils/photoScanner';

export default function ScanScreen() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const { blurryPhotos, offFramePhotos, setResults } = usePhotoStore();

  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  const handleScan = async () => {
    if (!permissionResponse?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          'Permission Required',
          'ClearShot needs access to your photos to scan them.'
        );
        return;
      }
    }

    setScanning(true);
    setProgress(0);

    try {
      const results = await scanPhotos((p) => setProgress(p));
      setResults(results);
    } catch (err) {
      Alert.alert('Error', 'Something went wrong during the scan.');
    } finally {
      setScanning(false);
    }
  };

  const totalFound = blurryPhotos.length + offFramePhotos.length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>ClearShot</Text>
      <Text style={styles.subtitle}>
        Scan your library for blurry, off-frame, and disposable photos.
      </Text>

      <TouchableOpacity
        style={[styles.button, scanning && styles.buttonDisabled]}
        onPress={handleScan}
        disabled={scanning}
      >
        <Text style={styles.buttonText}>
          {scanning ? `Scanning… ${Math.round(progress * 100)}%` : 'Start Scan'}
        </Text>
      </TouchableOpacity>

      {totalFound > 0 && (
        <View style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Scan Results</Text>
          <Text style={styles.resultItem}>🌫 Blurry photos: {blurryPhotos.length}</Text>
          <Text style={styles.resultItem}>📐 Off-frame photos: {offFramePhotos.length}</Text>
          <TouchableOpacity
            style={styles.reviewButton}
            onPress={() => router.push('/review')}
          >
            <Text style={styles.reviewButtonText}>Review & Delete →</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  content: { padding: 24, alignItems: 'center', paddingTop: 48 },
  title: { fontSize: 36, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#888', textAlign: 'center', marginBottom: 40, lineHeight: 22 },
  button: {
    backgroundColor: '#6c63ff',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  resultsCard: {
    marginTop: 32,
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    width: '100%',
  },
  resultsTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  resultItem: { color: '#ccc', fontSize: 15, marginBottom: 6 },
  reviewButton: {
    marginTop: 16,
    backgroundColor: '#ff4d4d',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  reviewButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
