import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { compressAssets } from '@/utils/compressor';

type CompressionResult = {
  id: string;
  filename: string;
  originalSize: number;
  compressedSize: number;
};

export default function CompressScreen() {
  const [compressing, setCompressing] = useState(false);
  const [results, setResults] = useState<CompressionResult[]>([]);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  const handleCompress = async () => {
    if (!permissionResponse?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permission Required', 'ClearShot needs photo access to compress images.');
        return;
      }
    }

    setCompressing(true);
    try {
      const compressed = await compressAssets();
      setResults(compressed);
      Alert.alert(
        'Done!',
        `Compressed ${compressed.length} photos. Tap each to see savings.`
      );
    } catch {
      Alert.alert('Error', 'Compression failed.');
    } finally {
      setCompressing(false);
    }
  };

  const totalSaved = results.reduce(
    (acc, r) => acc + (r.originalSize - r.compressedSize),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compress</Text>
      <Text style={styles.subtitle}>
        Losslessly reduce photo and video file sizes without sacrificing quality.
      </Text>

      <TouchableOpacity
        style={[styles.button, compressing && styles.buttonDisabled]}
        onPress={handleCompress}
        disabled={compressing}
      >
        <Text style={styles.buttonText}>
          {compressing ? 'Compressing…' : 'Compress Library'}
        </Text>
      </TouchableOpacity>

      {results.length > 0 && (
        <Text style={styles.savedText}>
          💾 Total saved: {(totalSaved / 1024 / 1024).toFixed(1)} MB
        </Text>
      )}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.resultRow}>
            <Text style={styles.filename} numberOfLines={1}>{item.filename}</Text>
            <Text style={styles.savings}>
              {((item.originalSize - item.compressedSize) / 1024).toFixed(0)} KB saved
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 24 },
  title: { fontSize: 30, fontWeight: '800', color: '#fff', marginTop: 24, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#888', marginBottom: 32, lineHeight: 20 },
  button: {
    backgroundColor: '#6c63ff',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  savedText: { color: '#6c63ff', fontSize: 16, fontWeight: '700', marginTop: 20, marginBottom: 8 },
  list: { marginTop: 8 },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1e1e1e',
  },
  filename: { color: '#ccc', flex: 1, marginRight: 8 },
  savings: { color: '#4caf50', fontWeight: '600' },
});
