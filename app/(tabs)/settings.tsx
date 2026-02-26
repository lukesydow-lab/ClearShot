import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { useSettingsStore } from '@/hooks/useSettingsStore';

export default function SettingsScreen() {
  const {
    blurThreshold,
    setBlurThreshold,
    includeVideos,
    setIncludeVideos,
    includeCloudPhotos,
    setIncludeCloudPhotos,
    compressionQuality,
    setCompressionQuality,
  } = useSettingsStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Scan</Text>

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Include Videos</Text>
            <Text style={styles.hint}>Scan video files for quality issues</Text>
          </View>
          <Switch
            value={includeVideos}
            onValueChange={setIncludeVideos}
            trackColor={{ true: '#6c63ff' }}
          />
        </View>

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Include Cloud Photos</Text>
            <Text style={styles.hint}>Scan photos stored in iCloud / Google Photos</Text>
          </View>
          <Switch
            value={includeCloudPhotos}
            onValueChange={setIncludeCloudPhotos}
            trackColor={{ true: '#6c63ff' }}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Blur Sensitivity</Text>
          <View style={styles.segmentRow}>
            {(['low', 'medium', 'high'] as const).map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.segment,
                  blurThreshold === level && styles.segmentActive,
                ]}
                onPress={() => setBlurThreshold(level)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    blurThreshold === level && styles.segmentTextActive,
                  ]}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compression</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Quality</Text>
          <View style={styles.segmentRow}>
            {(['max', 'balanced', 'small'] as const).map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.segment,
                  compressionQuality === level && styles.segmentActive,
                ]}
                onPress={() => setCompressionQuality(level)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    compressionQuality === level && styles.segmentTextActive,
                  ]}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 24 },
  title: { fontSize: 30, fontWeight: '800', color: '#fff', marginTop: 24, marginBottom: 24 },
  section: { marginBottom: 32 },
  sectionTitle: { color: '#555', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, marginBottom: 12, textTransform: 'uppercase' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  label: { color: '#fff', fontSize: 15, fontWeight: '500' },
  hint: { color: '#555', fontSize: 12, marginTop: 2 },
  segmentRow: { flexDirection: 'row', gap: 6 },
  segment: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
  },
  segmentActive: { backgroundColor: '#6c63ff' },
  segmentText: { color: '#888', fontSize: 13, fontWeight: '600' },
  segmentTextActive: { color: '#fff' },
});
