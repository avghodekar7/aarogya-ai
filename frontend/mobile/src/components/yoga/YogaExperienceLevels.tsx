import { Award, Check, Compass, Sprout } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { YOGA_EXPERIENCE_LEVELS } from '@/data/yogaCatalog';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaExperienceItem, YogaExperienceLevel } from '@/types/yoga';

interface YogaExperienceLevelsProps {
  selectedLevel: YogaExperienceLevel | null;
  onSelectLevel: (level: YogaExperienceLevel) => void;
}

function getLevelTint(surface: YogaExperienceItem['accentSurface']) {
  switch (surface) {
    case 'sageSoft':
      return Colors.sageSoft;
    case 'warmSand':
      return Colors.warmSand;
    case 'goldSoft':
      return Colors.goldSoft;
  }
}

function renderLevelIcon(level: YogaExperienceLevel, color: string) {
  switch (level) {
    case 'beginner':
      return <Sprout size={18} color={color} strokeWidth={1.9} />;
    case 'intermediate':
      return <Compass size={18} color={color} strokeWidth={1.9} />;
    case 'advanced':
      return <Award size={18} color={color} strokeWidth={1.9} />;
  }
}

export function YogaExperienceLevels({
  selectedLevel,
  onSelectLevel,
}: YogaExperienceLevelsProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  return (
    <View style={styles.section} accessibilityLabel="Browse yoga by experience level">
      <View style={styles.sectionHeader}>
        <View style={styles.headerTextGroup}>
          <Text style={isDesktop ? DashboardTypography.sectionHeadingDesktop : DashboardTypography.sectionHeadingMobile}>
            Browse by Experience
          </Text>
        </View>
      </View>

      <View style={[styles.row, !isDesktop && !isTablet ? styles.rowMobile : null]}>
        {YOGA_EXPERIENCE_LEVELS.map((item) => {
          const isSelected = selectedLevel === item.level;
          const tintColor = getLevelTint(item.accentSurface);

          return (
            <Pressable
              key={item.level}
              onPress={() => onSelectLevel(item.level)}
              accessibilityRole="button"
              accessibilityLabel={`${item.label} yoga level. ${item.headline}`}
              accessibilityState={{ selected: isSelected }}
              style={({ pressed }) => [
                styles.card,
                Shadows.subtle,
                isDesktop || isTablet ? styles.cardColumns : styles.cardMobile,
                isSelected ? styles.cardSelected : null,
                pressed ? styles.cardPressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.iconFrame,
                    { backgroundColor: isSelected ? Colors.forestGreen : tintColor },
                  ]}>
                  {renderLevelIcon(item.level, isSelected ? Colors.white : Colors.forestGreen)}
                </View>

                {isSelected ? (
                  <View style={styles.selectedChip}>
                    <Check size={12} color={Colors.white} strokeWidth={2.5} />
                    <Text style={styles.selectedChipText}>Selected</Text>
                  </View>
                ) : null}
              </View>

              <View style={styles.copyGroup}>
                <Text style={styles.cardHeading}>{item.label}</Text>
                <Text style={styles.cardDescription}>{item.headline}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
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
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.lg,
  },
  rowMobile: {
    flexDirection: 'column',
    gap: Spacing.sm + 4,
  },
  card: {
    borderRadius: Radii.card,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base + 2,
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  cardColumns: {
    flex: 1,
    minWidth: 0,
  },
  cardMobile: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: Spacing.md + 2,
  },
  cardSelected: {
    borderColor: Colors.forestGreen,
    borderWidth: 1.75,
    backgroundColor: Colors.creamSurface,
  },
  cardPressed: {
    opacity: 0.88,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  iconFrame: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
  },
  selectedChipText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.white,
  },
  copyGroup: {
    gap: 2,
    flex: 1,
    minWidth: 0,
  },
  cardHeading: {
    ...DashboardTypography.cardHeading,
    color: Colors.textPrimary,
  },
  cardDescription: {
    ...DashboardTypography.bodyCompact,
    color: Colors.textSecondary,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
