import { ArrowLeft, RotateCcw, Search, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { YogaPoseCard } from '@/components/yoga/YogaPoseCard';
import { YOGA_EXPERIENCE_LEVELS, YOGA_POSE_CATEGORIES, YOGA_POSES } from '@/data/yogaCatalog';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type {
  YogaExperienceLevel,
  YogaPoseCatalogItem,
  YogaPoseCategory,
} from '@/types/yoga';
import { filterYogaPoses } from '@/utils/yogaHelpers';

export function YogaLibraryScreen() {
  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseDetails,
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const { isDesktop, isTablet } = useResponsiveLayout();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<YogaPoseCategory | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<YogaExperienceLevel | null>(null);

  const filteredPoses = useMemo(
    () =>
      filterYogaPoses(YOGA_POSES, {
        query: searchQuery,
        category: selectedCategory,
        level: selectedLevel,
      }),
    [searchQuery, selectedCategory, selectedLevel]
  );

  const hasActiveFilters = Boolean(
    searchQuery.trim().length > 0 || selectedCategory !== null || selectedLevel !== null
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedLevel(null);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleSelectPose = (pose: YogaPoseCatalogItem) => {
    navigateToPoseDetails(pose.id);
  };

  const renderCategoryChip = (key: YogaPoseCategory | null, label: string) => {
    const isActive = selectedCategory === key;
    return (
      <Pressable
        key={key ?? 'all_categories'}
        onPress={() => setSelectedCategory(isActive && key !== null ? null : key)}
        accessibilityRole="button"
        accessibilityLabel={`Filter by ${label} category`}
        accessibilityState={{ selected: isActive }}
        style={({ pressed }) => [
          styles.filterChip,
          isActive ? styles.filterChipActive : null,
          pressed ? styles.chipPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Text style={[styles.filterChipText, isActive ? styles.filterChipTextActive : null]}>
          {label}
        </Text>
      </Pressable>
    );
  };

  const renderDifficultyChip = (level: YogaExperienceLevel | null, label: string) => {
    const isActive = selectedLevel === level;
    return (
      <Pressable
        key={level ?? 'all_levels'}
        onPress={() => setSelectedLevel(isActive && level !== null ? null : level)}
        accessibilityRole="button"
        accessibilityLabel={`Filter by ${label} difficulty`}
        accessibilityState={{ selected: isActive }}
        style={({ pressed }) => [
          styles.levelChip,
          isActive ? styles.levelChipActive : null,
          pressed ? styles.chipPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <Text style={[styles.levelChipText, isActive ? styles.levelChipTextActive : null]}>
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <DashboardShell
      activeNavKey="yoga"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {() => (
        <View style={[styles.container, !isDesktop ? styles.containerMobile : null]}>
          {/* Editorial Header */}
          <View style={styles.headerBlock}>
            <Pressable
              onPress={() => navigateToRoute('/yoga')}
              accessibilityRole="button"
              accessibilityLabel="Back to Yoga Studio"
              style={({ pressed }) => [
                styles.backLink,
                pressed ? styles.chipPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <ArrowLeft size={15} color={Colors.forestGreen} strokeWidth={2.1} />
              <Text style={styles.backLinkLabel}>Back to Yoga Studio</Text>
            </Pressable>

            <View style={styles.titleStack}>
              <Text style={styles.eyebrow}>ASANA ARCHIVE</Text>
              <Text
                accessibilityRole="header"
                style={
                  isDesktop
                    ? DashboardTypography.mainGreetingDesktop
                    : isTablet
                      ? DashboardTypography.mainGreetingTablet
                      : DashboardTypography.mainGreetingMobile
                }>
                Explore Yoga Poses
              </Text>
              <Text style={styles.subtitle}>
                Classical postures organised by focus, movement family, and experience level.
              </Text>
            </View>
          </View>

          {/* Search & Combined Filters */}
          <View style={[styles.filterSurface, !isDesktop ? styles.filterSurfaceMobile : null, Shadows.subtle]}>
            <View style={styles.searchInputShell}>
              <Search size={18} color={Colors.textMuted} strokeWidth={2} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search by English or Sanskrit name..."
                placeholderTextColor={Colors.textMuted}
                returnKeyType="search"
                autoCorrect={false}
                accessibilityLabel="Search yoga poses by English or Sanskrit name"
                style={[styles.searchInput, Platform.OS === 'web' ? (styles.webInputReset as object) : null]}
              />
              {searchQuery.length > 0 ? (
                <Pressable
                  onPress={handleClearSearch}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  style={({ pressed }) => [
                    styles.clearSearchButton,
                    pressed ? styles.chipPressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <X size={15} color={Colors.textSecondary} strokeWidth={2.2} />
                </Pressable>
              ) : null}
            </View>

            <View style={styles.filterGroup}>
              <Text style={styles.filterGroupLabel}>CATEGORY</Text>
              {isDesktop || isTablet ? (
                <View style={styles.wrapChipsRow}>
                  {renderCategoryChip(null, 'All Categories')}
                  {YOGA_POSE_CATEGORIES.map((cat) => renderCategoryChip(cat.key, cat.label))}
                </View>
              ) : (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalChipsContent}
                  style={styles.horizontalScroll}>
                  {renderCategoryChip(null, 'All Categories')}
                  {YOGA_POSE_CATEGORIES.map((cat) => renderCategoryChip(cat.key, cat.label))}
                </ScrollView>
              )}
            </View>

            <View style={[styles.bottomFilterRow, !isDesktop && !isTablet ? styles.bottomFilterRowMobile : null]}>
              <View style={styles.difficultyGroup}>
                <Text style={styles.filterGroupLabel}>DIFFICULTY</Text>
                {isDesktop || isTablet ? (
                  <View style={styles.wrapChipsRow}>
                    {renderDifficultyChip(null, 'All Levels')}
                    {YOGA_EXPERIENCE_LEVELS.map((lvl) => renderDifficultyChip(lvl.level, lvl.label))}
                  </View>
                ) : (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontalChipsContent}
                    style={styles.horizontalScroll}>
                    {renderDifficultyChip(null, 'All Levels')}
                    {YOGA_EXPERIENCE_LEVELS.map((lvl) => renderDifficultyChip(lvl.level, lvl.label))}
                  </ScrollView>
                )}
              </View>

              <View style={styles.resultsMetaRow}>
                <Text style={styles.resultsCount}>
                  Showing {filteredPoses.length} of {YOGA_POSES.length} poses
                </Text>
                {hasActiveFilters ? (
                  <Pressable
                    onPress={handleClearFilters}
                    accessibilityRole="button"
                    accessibilityLabel="Clear all filters"
                    style={({ pressed }) => [
                      styles.clearAllButton,
                      pressed ? styles.chipPressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <RotateCcw size={13} color={Colors.forestGreen} strokeWidth={2.1} />
                    <Text style={styles.clearAllText}>Clear filters</Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          </View>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {/* Pose Gallery or Empty State */}
          {filteredPoses.length === 0 ? (
            <View style={[styles.emptyStateCard, Shadows.subtle]} accessibilityLabel="No poses found">
              <View style={styles.emptyIconFrame}>
                <Search size={22} color={Colors.forestGreen} strokeWidth={1.9} />
              </View>
              <Text style={styles.emptyHeading}>No matching poses found</Text>
              <Text style={styles.emptyDescription}>
                Try adjusting your search phrase or clearing active category and difficulty filters.
              </Text>
              <Pressable
                onPress={handleClearFilters}
                accessibilityRole="button"
                accessibilityLabel="Clear search and filters"
                style={({ pressed }) => [
                  styles.emptyButton,
                  pressed ? styles.chipPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.emptyButtonLabel}>Clear Search &amp; Filters</Text>
              </Pressable>
            </View>
          ) : (
            <View
              style={[styles.galleryGrid, !isDesktop && !isTablet ? styles.galleryGridMobile : null]}
              accessibilityLabel="Yoga pose gallery">
              {filteredPoses.map((pose) => (
                <YogaPoseCard
                  key={pose.id}
                  pose={pose}
                  imageHeight={isDesktop ? 202 : isTablet ? 186 : 194}
                  cardStyle={
                    isDesktop
                      ? styles.poseCardDesktop
                      : isTablet
                        ? styles.poseCardTablet
                        : styles.poseCardMobile
                  }
                  onPress={handleSelectPose}
                />
              ))}
            </View>
          )}
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.xl,
  },
  containerMobile: {
    gap: Spacing.lg,
  },
  headerBlock: {
    gap: Spacing.md,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  backLinkLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.forestGreen,
  },
  titleStack: {
    gap: 6,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  subtitle: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    maxWidth: 640,
  },
  filterSurface: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.base + 2,
    overflow: 'hidden',
  },
  filterSurfaceMobile: {
    padding: Spacing.base + 2,
    gap: Spacing.base,
  },
  searchInputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    minHeight: 48,
    borderRadius: Radii.input,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.base,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 15.5,
    lineHeight: 21,
    color: Colors.textPrimary,
    paddingVertical: Spacing.sm + 2,
  },
  webInputReset: {
    outlineWidth: 0,
  },
  clearSearchButton: {
    width: 28,
    height: 28,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterGroup: {
    gap: Spacing.sm,
  },
  filterGroupLabel: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.textMuted,
  },
  wrapChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  horizontalScroll: {
    marginHorizontal: -(Spacing.base + 2),
  },
  horizontalChipsContent: {
    paddingHorizontal: Spacing.base + 2,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  filterChipActive: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  filterChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  filterChipTextActive: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.white,
  },
  bottomFilterRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.base,
    flexWrap: 'wrap',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
  },
  bottomFilterRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  difficultyGroup: {
    gap: Spacing.sm,
  },
  levelChip: {
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: 6,
    borderRadius: Radii.sm + 2,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  levelChipActive: {
    backgroundColor: Colors.goldSoft,
    borderColor: Colors.forestGreen,
  },
  levelChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  levelChipTextActive: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.forestGreen,
  },
  resultsMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    flexWrap: 'wrap',
  },
  resultsCount: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  clearAllText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  chipPressed: {
    opacity: 0.84,
  },
  galleryGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  galleryGridMobile: {
    flexDirection: 'column',
    gap: Spacing.base,
  },
  poseCardDesktop: {
    width: '31.5%',
    flexGrow: 1,
    minWidth: 270,
    maxWidth: 382,
  },
  poseCardTablet: {
    width: '48%',
    flexGrow: 1,
    minWidth: 250,
  },
  poseCardMobile: {
    width: '100%',
  },
  emptyStateCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xxl,
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
  },
  emptyIconFrame: {
    width: 46,
    height: 46,
    borderRadius: Radii.input,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  emptyHeading: {
    ...DashboardTypography.cardHeading,
    color: Colors.forestGreen,
  },
  emptyDescription: {
    ...DashboardTypography.bodyCompact,
    color: Colors.textSecondary,
    maxWidth: 460,
  },
  emptyButton: {
    marginTop: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 3,
    borderRadius: Radii.button,
    backgroundColor: Colors.forestGreen,
  },
  emptyButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.white,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
