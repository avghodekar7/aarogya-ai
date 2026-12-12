import { ArrowRight, RotateCcw } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';
import { formatYogaDifficultyLabel, getYogaDifficultySurface } from '@/utils/yogaHelpers';

interface YogaFeaturedPosesProps {
  poses: readonly YogaPoseCatalogItem[];
  hasActiveFilters: boolean;
  filterSummary: string;
  onClearFilters: () => void;
  onSelectPose: (pose: YogaPoseCatalogItem) => void;
  onExploreLibraryPress?: () => void;
}

export function YogaFeaturedPoses({
  poses,
  hasActiveFilters,
  filterSummary,
  onClearFilters,
  onSelectPose,
  onExploreLibraryPress,
}: YogaFeaturedPosesProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  return (
    <View style={styles.section} accessibilityLabel="Featured yoga poses">
      <View style={styles.sectionHeader}>
        <View style={styles.headerTextGroup}>
          <Text style={isDesktop ? DashboardTypography.sectionHeadingDesktop : DashboardTypography.sectionHeadingMobile}>
            Featured Poses
          </Text>
        </View>

        <View style={styles.filterMetaRow}>
          <Text style={styles.filterSummaryText}>{filterSummary}</Text>
          {hasActiveFilters ? (
            <Pressable
              onPress={onClearFilters}
              accessibilityRole="button"
              accessibilityLabel="Clear pose filters"
              style={({ pressed }) => [
                styles.resetButton,
                pressed ? styles.cardPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <RotateCcw size={13} color={Colors.forestGreen} strokeWidth={2.1} />
              <Text style={styles.resetButtonLabel}>Show all</Text>
            </Pressable>
          ) : null}
          {onExploreLibraryPress ? (
            <Pressable
              onPress={onExploreLibraryPress}
              accessibilityRole="button"
              accessibilityLabel="Explore all yoga poses"
              style={({ pressed }) => [
                styles.libraryLinkButton,
                pressed ? styles.cardPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <Text style={styles.libraryLinkText}>Full Library</Text>
              <ArrowRight size={13} color={Colors.forestGreen} strokeWidth={2.2} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {poses.length === 0 ? (
        <View style={[styles.emptyCard, Shadows.subtle]}>
          <Text style={styles.emptyHeading}>No poses match this combination yet</Text>
          <Text style={styles.emptyDescription}>
            Clear the active filter to view all curated postures.
          </Text>
          <Pressable
            onPress={onClearFilters}
            accessibilityRole="button"
            accessibilityLabel="Reset filters to view all poses"
            style={({ pressed }) => [
              styles.emptyResetButton,
              pressed ? styles.cardPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.emptyResetLabel}>View All Poses</Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.grid, !isDesktop && !isTablet ? styles.gridMobile : null]}>
          {poses.map((pose) => (
            <Pressable
              key={pose.id}
              onPress={() => onSelectPose(pose)}
              accessibilityRole="button"
              accessibilityLabel={`${pose.englishName}, ${pose.sanskritName}. ${formatYogaDifficultyLabel(pose.level)}`}
              style={({ pressed }) => [
                styles.poseCard,
                Shadows.subtle,
                isDesktop
                  ? styles.poseCardDesktop
                  : isTablet
                    ? styles.poseCardTablet
                    : styles.poseCardMobile,
                pressed ? styles.cardPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.cardHeaderRow}>
                <View style={[styles.levelBadge, { backgroundColor: getYogaDifficultySurface(pose.level) }]}>
                  <Text style={styles.levelBadgeText}>{formatYogaDifficultyLabel(pose.level)}</Text>
                </View>
                <View style={styles.arrowCircle}>
                  <ArrowRight size={14} color={Colors.forestGreen} strokeWidth={2} />
                </View>
              </View>

              <View style={styles.titleBlock}>
                <Text style={styles.englishName} numberOfLines={1}>
                  {pose.englishName}
                </Text>
                <Text style={styles.sanskritName} numberOfLines={1}>
                  {pose.sanskritName}
                </Text>
              </View>

              <Text style={styles.focusLabel} numberOfLines={1}>
                {pose.focusArea}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    gap: Spacing.base,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.md,
    flexWrap: 'wrap',
  },
  headerTextGroup: {
    gap: 3,
  },
  sectionEyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  filterMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flexWrap: 'wrap',
  },
  filterSummaryText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  resetButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  libraryLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  libraryLinkText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  gridMobile: {
    flexDirection: 'column',
    gap: Spacing.sm + 4,
  },
  poseCard: {
    borderRadius: Radii.card,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base + 2,
    justifyContent: 'space-between',
    gap: Spacing.sm + 2,
  },
  poseCardDesktop: {
    width: '31.5%',
    flexGrow: 1,
    minWidth: 260,
  },
  poseCardTablet: {
    width: '48%',
    flexGrow: 1,
    minWidth: 240,
  },
  poseCardMobile: {
    width: '100%',
  },
  cardPressed: {
    opacity: 0.88,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  levelBadge: {
    paddingHorizontal: Spacing.sm + 3,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  levelBadgeText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.forestGreen,
  },
  arrowCircle: {
    width: 28,
    height: 28,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    gap: 2,
  },
  englishName: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  sanskritName: {
    fontFamily: FontFamilies.editorialItalic,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.forestGreen,
  },
  focusLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  emptyCard: {
    width: '100%',
    borderRadius: Radii.card,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  emptyHeading: {
    ...DashboardTypography.cardHeading,
    color: Colors.forestGreen,
  },
  emptyDescription: {
    ...DashboardTypography.bodyCompact,
    color: Colors.textSecondary,
  },
  emptyResetButton: {
    marginTop: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radii.button,
    backgroundColor: Colors.forestGreen,
  },
  emptyResetLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.white,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
