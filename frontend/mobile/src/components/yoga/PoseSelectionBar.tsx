import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';

import { YogaPoseMedia } from '@/components/yoga/YogaPoseMedia';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';
import {
  filterYogaPoses,
  formatYogaDifficultyLabel,
  getYogaDifficultySurface,
} from '@/utils/yogaHelpers';

interface PoseSelectionBarProps {
  poses: readonly YogaPoseCatalogItem[];
  selectedPose: YogaPoseCatalogItem;
  onSelectPose: (pose: YogaPoseCatalogItem) => void;
  onOpenPoseDetails: (poseId: string) => void;
}

export function PoseSelectionBar({
  poses,
  selectedPose,
  onSelectPose,
  onOpenPoseDetails,
}: PoseSelectionBarProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPoses = useMemo(
    () => filterYogaPoses(poses, { query: searchQuery }),
    [poses, searchQuery]
  );

  const handleTogglePicker = () => {
    setPickerOpen((prev) => !prev);
  };

  const handleChoosePose = (pose: YogaPoseCatalogItem) => {
    onSelectPose(pose);
    setPickerOpen(false);
    setSearchQuery('');
  };

  return (
    <View style={[styles.wrapper, Shadows.subtle]} accessibilityLabel="Target pose selector">
      <View style={[styles.selectedRow, !isDesktop && !isTablet ? styles.selectedRowMobile : null]}>
        <View style={styles.selectedLeft}>
          <View style={styles.thumbFrame}>
            <YogaPoseMedia
              image={selectedPose.image}
              imagePosition={selectedPose.imagePosition}
              accessibilityLabel={selectedPose.accessibilityLabel}
              imageStyle={styles.thumbImage}
              compact
            />
          </View>

          <View style={styles.selectedCopy}>
            <Text style={styles.eyebrow}>TARGET POSE</Text>
            <View style={styles.titleRow}>
              <Text style={styles.englishTitle} numberOfLines={1}>
                {selectedPose.englishName}
              </Text>
              <View
                style={[
                  styles.levelPill,
                  { backgroundColor: getYogaDifficultySurface(selectedPose.level) },
                ]}>
                <Text style={styles.levelPillText}>
                  {formatYogaDifficultyLabel(selectedPose.level)}
                </Text>
              </View>
            </View>
            <Text style={styles.sanskritTitle} numberOfLines={1}>
              {selectedPose.sanskritName} · {selectedPose.categoryLabel}
            </Text>
          </View>
        </View>

        <View style={[styles.actionsRow, !isDesktop && !isTablet ? styles.actionsRowMobile : null]}>
          <Pressable
            onPress={() => onOpenPoseDetails(selectedPose.id)}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${selectedPose.englishName}`}
            style={({ pressed }) => [
              styles.detailsButton,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.detailsButtonText}>Pose Details</Text>
            <ArrowUpRight size={15} color={Colors.forestGreen} strokeWidth={2.1} />
          </Pressable>

          <Pressable
            onPress={handleTogglePicker}
            accessibilityRole="button"
            accessibilityLabel={pickerOpen ? 'Close pose selector' : 'Change selected pose'}
            style={({ pressed }) => [
              styles.changeButton,
              pickerOpen ? styles.changeButtonActive : null,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text
              style={[
                styles.changeButtonText,
                pickerOpen ? styles.changeButtonTextActive : null,
              ]}>
              {pickerOpen ? 'Close List' : 'Change Pose'}
            </Text>
            {pickerOpen ? (
              <ChevronUp size={16} color={Colors.white} strokeWidth={2.2} />
            ) : (
              <ChevronDown size={16} color={Colors.forestGreen} strokeWidth={2.2} />
            )}
          </Pressable>
        </View>
      </View>

      {pickerOpen ? (
        <View style={styles.pickerDrawer} accessibilityLabel="Choose a yoga pose">
          <View style={styles.searchBox}>
            <Search size={16} color={Colors.textMuted} strokeWidth={2} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search poses by English or Sanskrit name..."
              placeholderTextColor={Colors.textMuted}
              accessibilityLabel="Search yoga poses"
              style={styles.searchInput}
            />
            {searchQuery.length > 0 ? (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear pose search"
                style={styles.clearBtn}>
                <X size={15} color={Colors.textSecondary} strokeWidth={2.2} />
              </Pressable>
            ) : null}
          </View>

          {filteredPoses.length === 0 ? (
            <Text style={styles.emptySearchText}>
              No poses match "{searchQuery.trim()}". Try clearing the filter.
            </Text>
          ) : (
            <View
              style={[
                styles.poseOptionsGrid,
                isDesktop
                  ? styles.poseOptionsGridDesktop
                  : isTablet
                    ? styles.poseOptionsGridTablet
                    : styles.poseOptionsGridMobile,
              ]}>
              {filteredPoses.map((pose) => {
                const isSelected = pose.id === selectedPose.id;
                return (
                  <Pressable
                    key={pose.id}
                    onPress={() => handleChoosePose(pose)}
                    accessibilityRole="button"
                    accessibilityLabel={`Select ${pose.englishName}`}
                    accessibilityState={{ selected: isSelected }}
                    style={({ pressed }) => [
                      styles.poseOptionCard,
                      isDesktop
                        ? styles.poseOptionCardDesktop
                        : isTablet
                          ? styles.poseOptionCardTablet
                          : styles.poseOptionCardMobile,
                      isSelected ? styles.poseOptionCardSelected : null,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <YogaPoseMedia
                      image={pose.image}
                      imagePosition={pose.imagePosition}
                      accessibilityLabel={pose.accessibilityLabel}
                      imageStyle={styles.optionThumb}
                      placeholderStyle={styles.optionThumb}
                      compact
                    />
                    <View style={styles.optionText}>
                      <Text style={styles.optionEnglish} numberOfLines={1}>
                        {pose.englishName}
                      </Text>
                      <Text style={styles.optionSanskrit} numberOfLines={1}>
                        {pose.sanskritName}
                      </Text>
                    </View>
                    {isSelected ? (
                      <View style={styles.selectedCheck}>
                        <Check size={13} color={Colors.white} strokeWidth={2.5} />
                      </View>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.base + 2,
    gap: Spacing.base,
  },
  selectedRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.base,
    flexWrap: 'wrap',
  },
  selectedRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: Spacing.md,
  },
  selectedLeft: {
    flex: 1,
    minWidth: 240,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md + 2,
  },
  thumbFrame: {
    width: 68,
    height: 68,
    borderRadius: Radii.input,
    overflow: 'hidden',
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  selectedCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  englishTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  levelPill: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  levelPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.forestGreen,
  },
  sanskritTitle: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flexWrap: 'wrap',
  },
  actionsRowMobile: {
    width: '100%',
    justifyContent: 'space-between',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: Spacing.md + 2,
    minHeight: 40,
    borderRadius: Radii.button,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  detailsButtonText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md + 4,
    minHeight: 40,
    borderRadius: Radii.button,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  changeButtonActive: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  changeButtonText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  changeButtonTextActive: {
    color: Colors.white,
  },
  pickerDrawer: {
    paddingTop: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    gap: Spacing.md,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input,
    paddingHorizontal: Spacing.md,
    minHeight: 42,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
    paddingVertical: 6,
  },
  clearBtn: {
    padding: 4,
  },
  emptySearchText: {
    ...DashboardTypography.bodyCompact,
    color: Colors.textSecondary,
    paddingVertical: Spacing.sm,
  },
  poseOptionsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  poseOptionsGridDesktop: {},
  poseOptionsGridTablet: {},
  poseOptionsGridMobile: {},
  poseOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    padding: Spacing.sm + 2,
    borderRadius: Radii.input,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  poseOptionCardDesktop: {
    width: '32.4%',
  },
  poseOptionCardTablet: {
    width: '48.8%',
  },
  poseOptionCardMobile: {
    width: '100%',
  },
  poseOptionCardSelected: {
    backgroundColor: Colors.sageSoft,
    borderColor: Colors.forestGreen,
  },
  optionThumb: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    backgroundColor: Colors.warmSand,
  },
  optionText: {
    flex: 1,
    minWidth: 0,
    gap: 1,
  },
  optionEnglish: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textPrimary,
  },
  optionSanskrit: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 14,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  selectedCheck: {
    width: 22,
    height: 22,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
