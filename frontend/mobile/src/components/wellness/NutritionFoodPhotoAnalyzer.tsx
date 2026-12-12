import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Camera, ImagePlus, RefreshCw, ScanSearch, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { StatusBanner } from '@/components/ui/StatusBanner';
import { analyzeFoodPhoto } from '@/services/wellnessService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { FoodPhotoAnalysisResult, FoodPhotoAsset } from '@/types/wellness';

interface NutritionFoodPhotoAnalyzerProps {
  selectedPhoto: FoodPhotoAsset | null;
  onSelectPhoto: (photo: FoodPhotoAsset | null) => void;
}

export function NutritionFoodPhotoAnalyzer({
  selectedPhoto,
  onSelectPhoto,
}: NutritionFoodPhotoAnalyzerProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<FoodPhotoAnalysisResult | null>(null);
  const [pickerNotice, setPickerNotice] = useState<string | null>(null);

  const handlePickFromGallery = async () => {
    setPickerNotice(null);
    setAnalysisResult(null);
    try {
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          setPickerNotice('Gallery permission is required to select a meal photograph.');
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        onSelectPhoto({
          uri: asset.uri,
          fileName: asset.fileName ?? null,
          width: asset.width,
          height: asset.height,
          mimeType: asset.mimeType ?? null,
        });
      }
    } catch {
      setPickerNotice('Unable to open device gallery on this device.');
    }
  };

  const handleCaptureWithCamera = async () => {
    setPickerNotice(null);
    setAnalysisResult(null);
    try {
      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          setPickerNotice('Camera permission is required to capture a meal photograph.');
          return;
        }
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.85,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        onSelectPhoto({
          uri: asset.uri,
          fileName: asset.fileName ?? null,
          width: asset.width,
          height: asset.height,
          mimeType: asset.mimeType ?? null,
        });
      }
    } catch {
      setPickerNotice(
        'Camera capture is not supported in this browser or device. Use Upload from Gallery instead.'
      );
    }
  };

  const handleRemovePhoto = () => {
    onSelectPhoto(null);
    setAnalysisResult(null);
    setPickerNotice(null);
  };

  const handleAnalyzeFood = async () => {
    if (!selectedPhoto) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeFoodPhoto({
        uri: selectedPhoto.uri,
        fileName: selectedPhoto.fileName,
        mimeType: selectedPhoto.mimeType,
      });
      setAnalysisResult(result);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <View style={[styles.card, Platform.OS === 'web' ? Shadows.subtle : null]}>
      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <ScanSearch size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
        </View>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Food Photo Analysis</Text>
          <Text style={styles.subtitle}>
            Upload or capture a meal photo to prepare calorie and nutrition estimation.
          </Text>
        </View>
      </View>

      {pickerNotice ? <StatusBanner variant="info" message={pickerNotice} /> : null}

      {!selectedPhoto ? (
        <View style={styles.uploadZone}>
          <Text style={styles.uploadPrompt}>Select a meal photograph</Text>
          <View style={styles.uploadButtonsRow}>
            <Pressable
              onPress={handlePickFromGallery}
              accessibilityRole="button"
              accessibilityLabel="Upload food photo from gallery"
              style={({ pressed }) => [
                styles.primaryActionButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <ImagePlus size={16} color={Colors.white} strokeWidth={2} />
              <Text style={styles.primaryActionLabel}>Upload from Gallery</Text>
            </Pressable>

            <Pressable
              onPress={handleCaptureWithCamera}
              accessibilityRole="button"
              accessibilityLabel="Capture food photo with camera"
              style={({ pressed }) => [
                styles.secondaryActionButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <Camera size={16} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.secondaryActionLabel}>Capture with Camera</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View style={styles.previewSection}>
          <View style={styles.previewImageWrap}>
            <Image
              source={{ uri: selectedPhoto.uri }}
              contentFit="cover"
              style={styles.previewImage}
              accessibilityLabel="Selected meal photograph preview"
            />
          </View>

          <View style={styles.previewActionsRow}>
            <Pressable
              onPress={handleAnalyzeFood}
              disabled={isAnalyzing}
              accessibilityRole="button"
              accessibilityLabel="Analyse Food"
              style={({ pressed }) => [
                styles.analyzeButton,
                isAnalyzing ? styles.disabledButton : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              {isAnalyzing ? (
                <ActivityIndicator size="small" color={Colors.white} />
              ) : (
                <ScanSearch size={16} color={Colors.white} strokeWidth={2} />
              )}
              <Text style={styles.primaryActionLabel}>
                {isAnalyzing ? 'Checking service...' : 'Analyse Food'}
              </Text>
            </Pressable>

            <Pressable
              onPress={handlePickFromGallery}
              accessibilityRole="button"
              accessibilityLabel="Replace food photo"
              style={({ pressed }) => [
                styles.secondaryActionButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <RefreshCw size={15} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.secondaryActionLabel}>Replace</Text>
            </Pressable>

            <Pressable
              onPress={handleRemovePhoto}
              accessibilityRole="button"
              accessibilityLabel="Remove food photo"
              style={({ pressed }) => [
                styles.removeButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <Trash2 size={15} color={Colors.error} strokeWidth={2} />
              <Text style={styles.removeLabel}>Remove</Text>
            </Pressable>
          </View>
        </View>
      )}

      {analysisResult ? (
        <StatusBanner
          variant={analysisResult.status === 'error' ? 'error' : 'info'}
          message={analysisResult.message}
        />
      ) : null}

      {/* Prepared Analysis Results Layout (Empty / Awaiting Backend Recognition) */}
      <View style={styles.resultsPanel}>
        <Text style={styles.resultsHeading}>Analysis Results</Text>

        <View style={styles.resultsMetricsRow}>
          <View style={styles.resultTile}>
            <Text style={styles.resultLabel}>Identified Items</Text>
            <Text style={styles.resultValue}>
              {analysisResult && analysisResult.identifiedItems.length > 0
                ? analysisResult.identifiedItems.map((i) => i.name).join(', ')
                : '—'}
            </Text>
          </View>

          <View style={styles.resultTile}>
            <Text style={styles.resultLabel}>Estimated Portion</Text>
            <Text style={styles.resultValue}>
              {analysisResult && analysisResult.identifiedItems.length > 0
                ? analysisResult.identifiedItems.map((i) => i.estimatedPortion).join(', ')
                : '—'}
            </Text>
          </View>

          <View style={styles.resultTile}>
            <Text style={styles.resultLabel}>Estimated Calories</Text>
            <Text style={styles.resultValue}>
              {analysisResult && analysisResult.totalEstimatedCalories !== null
                ? `${analysisResult.totalEstimatedCalories} kcal`
                : '—'}
            </Text>
          </View>
        </View>

        <View style={styles.macrosRow}>
          <Text style={styles.macrosLabel}>Nutritional Info (Protein · Carbs · Fat):</Text>
          <Text style={styles.macrosValue}>Awaiting image-analysis service</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 23,
    color: Colors.deepCharcoal,
  },
  subtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  uploadZone: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderHover,
    padding: Spacing.lg,
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  uploadPrompt: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  uploadButtonsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  primaryActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.md + 4,
    paddingVertical: Spacing.sm + 4,
  },
  analyzeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.terracottaAccessible,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  disabledButton: {
    opacity: 0.7,
  },
  primaryActionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.white,
  },
  secondaryActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.button,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 4,
  },
  secondaryActionLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  previewSection: {
    gap: Spacing.md,
  },
  previewImageWrap: {
    width: '100%',
    height: 220,
    borderRadius: Radii.input,
    overflow: 'hidden',
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.errorSurface,
    borderRadius: Radii.button,
    borderWidth: 1,
    borderColor: Colors.errorBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
  },
  removeLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.error,
  },
  resultsPanel: {
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.dividerHairline,
    padding: Spacing.md + 2,
    gap: Spacing.sm + 4,
  },
  resultsHeading: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  resultsMetricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  resultTile: {
    flex: 1,
    minWidth: 130,
    gap: 3,
  },
  resultLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.textMuted,
  },
  resultValue: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  macrosRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
  },
  macrosLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  macrosValue: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
