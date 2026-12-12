import { LinearGradient } from 'expo-linear-gradient';
import { ArrowUpRight, Check } from 'lucide-react-native';
import React from 'react';
import {
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { YOGA_STYLES } from '@/data/yogaCatalog';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { YogaStyleItem, YogaStyleKey } from '@/types/yoga';

interface YogaStylesSectionProps {
  selectedStyle: YogaStyleKey | null;
  onSelectStyle: (item: YogaStyleItem) => void;
}

export function YogaStylesSection({
  selectedStyle,
  onSelectStyle,
}: YogaStylesSectionProps) {
  const { width, isDesktop, isTablet } = useResponsiveLayout();
  const mobileCardWidth = Math.min(Math.max(width - 96, 238), 290);

  const renderStyleCard = (item: YogaStyleItem, cardStyle: object) => {
    const isSelected = selectedStyle === item.key;

    return (
      <Pressable
        key={item.key}
        onPress={() => onSelectStyle(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.title}. ${item.subtitle}`}
        accessibilityState={{ selected: isSelected }}
        style={({ pressed }) => [
          styles.photoCard,
          Shadows.subtle,
          cardStyle,
          isSelected ? styles.photoCardSelected : null,
          pressed ? styles.cardPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <ImageBackground
          source={item.image}
          resizeMode="cover"
          style={styles.cardImageBg}
          imageStyle={styles.cardImageStyle}
          accessibilityLabel={item.accessibilityLabel}>
          <LinearGradient
            colors={[
              'rgba(25, 55, 45, 0.34)',
              'rgba(25, 55, 45, 0.04)',
              'rgba(25, 55, 45, 0.34)',
              'rgba(25, 55, 45, 0.86)',
            ]}
            locations={[0, 0.38, 0.68, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={[StyleSheet.absoluteFill, styles.gradientLayer]}
            pointerEvents="none"
          />
          <View style={[styles.cardOverlay, !isDesktop && !isTablet ? styles.cardOverlayMobile : null]}>
            <View style={styles.cardTopMeta}>
              <Text style={styles.cardEyebrow}>{item.eyebrow}</Text>
              <View style={[styles.cornerBadge, isSelected ? styles.cornerBadgeActive : null]}>
                {isSelected ? (
                  <Check size={14} color={Colors.deepGreen} strokeWidth={2.4} />
                ) : (
                  <ArrowUpRight size={15} color={Colors.white} strokeWidth={2} />
                )}
              </View>
            </View>

            <View style={styles.cardBottomCopy}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={1}>
                {item.description}
              </Text>
            </View>
          </View>
        </ImageBackground>
      </Pressable>
    );
  };

  return (
    <View style={styles.section} accessibilityLabel="Explore yoga styles">
      <View style={styles.sectionHeader}>
        <View style={styles.headerTextGroup}>
          <Text style={isDesktop ? DashboardTypography.sectionHeadingDesktop : DashboardTypography.sectionHeadingMobile}>
            Explore Yoga
          </Text>
        </View>
        <Text style={styles.sectionTagline}>Select a discipline to filter poses</Text>
      </View>

      {isDesktop || isTablet ? (
        <View style={[styles.grid, isTablet ? styles.gridTablet : null]}>
          {YOGA_STYLES.map((item) =>
            renderStyleCard(
              item,
              isDesktop ? styles.desktopStyleCard : styles.tabletStyleCard
            )
          )}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.mobileCarouselContent}
          style={styles.mobileCarousel}>
          {YOGA_STYLES.map((item) =>
            renderStyleCard(item, { width: mobileCardWidth, height: 224 })
          )}
        </ScrollView>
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
  sectionTagline: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  gridTablet: {
    gap: Spacing.base,
  },
  desktopStyleCard: {
    width: '48.5%',
    flexGrow: 1,
    minWidth: 320,
    height: 236,
  },
  tabletStyleCard: {
    width: '48%',
    flexGrow: 1,
    minWidth: 260,
    height: 212,
  },
  photoCard: {
    borderRadius: Radii.hero,
    overflow: 'hidden',
    backgroundColor: Colors.deepGreen,
    borderWidth: 1.5,
    borderColor: Colors.borderSubtle,
  },
  photoCardSelected: {
    borderColor: Colors.mutedGold,
    borderWidth: 2.5,
  },
  cardPressed: {
    opacity: 0.9,
  },
  cardImageBg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  cardImageStyle: {
    zIndex: 0,
    width: '100%',
    height: '100%',
  },
  gradientLayer: {
    zIndex: 1,
  },
  cardOverlay: {
    flex: 1,
    zIndex: 2,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.lg,
    justifyContent: 'space-between',
  },
  cardOverlayMobile: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  cardTopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  cardEyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.mutedGold,
  },
  cornerBadge: {
    width: 30,
    height: 30,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(25, 55, 45, 0.58)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cornerBadgeActive: {
    backgroundColor: Colors.goldSoft,
    borderColor: Colors.mutedGold,
  },
  cardBottomCopy: {
    gap: 4,
    maxWidth: 420,
  },
  cardTitle: {
    ...DashboardTypography.cardHeading,
    color: Colors.white,
  },
  cardDescription: {
    ...DashboardTypography.bodyCompact,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(247, 242, 234, 0.92)',
  },
  mobileCarousel: {
    marginRight: -Spacing.lg,
  },
  mobileCarouselContent: {
    paddingLeft: 0,
    paddingRight: Spacing.lg,
    gap: Spacing.md,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
