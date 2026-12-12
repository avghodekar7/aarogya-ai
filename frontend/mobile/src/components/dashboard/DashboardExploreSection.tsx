import { LinearGradient } from 'expo-linear-gradient';
import { ArrowUpRight } from 'lucide-react-native';
import React from 'react';
import {
  ImageBackground,
  type ImageSourcePropType,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { ExploreCategoryKey } from '@/types/dashboard';

export interface ExploreFeatureItem {
  key: ExploreCategoryKey;
  eyebrow: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
  accessibilityLabel: string;
  pendingMessage: string;
}

const EXPLORE_ITEMS: readonly ExploreFeatureItem[] = [
  {
    key: 'yoga_movement',
    eyebrow: 'PRACTICE LIBRARY',
    title: 'Yoga & Movement',
    description: 'Foundational postures and unhurried flows tailored to your breath.',
    image: require('@/assets/images/dashboard-explore-movement.jpg'),
    accessibilityLabel: 'Practitioner in a seated spinal twist on a yoga mat in a sunlit wooden studio',
    pendingMessage:
      'The curated Yoga & Movement library will open here once the Yoga module is connected.',
  },
  {
    key: 'healthy_nourishment',
    eyebrow: 'NOURISHMENT',
    title: 'Healthy Nourishment',
    description: 'Wholesome seasonal meals and balanced hydration guidance.',
    image: require('@/assets/images/dashboard-explore-nourishment.jpg'),
    accessibilityLabel: 'Fresh wholesome vegetable grain bowls with avocado, herbs, and lime water',
    pendingMessage:
      'Diet recommendations and wholesome meal logging will appear once backend nutrition modules connect.',
  },
  {
    key: 'mindful_living',
    eyebrow: 'STILLNESS & REST',
    title: 'Mindful Living',
    description: 'Calm breathwork and nature-inspired pauses for everyday balance.',
    image: require('@/assets/images/dashboard-explore-mindful.jpg'),
    accessibilityLabel: 'Soft morning sunbeams filtering through a misty tranquil forest path',
    pendingMessage:
      'Mindful living reflections and breathwork sessions will unlock in upcoming wellness updates.',
  },
];

interface DashboardExploreSectionProps {
  onSelectFeature: (item: ExploreFeatureItem) => void;
}

export function DashboardExploreSection({ onSelectFeature }: DashboardExploreSectionProps) {
  const { width, isDesktop, isTablet } = useResponsiveLayout();
  const [featuredItem, nourishmentItem, mindfulItem] = EXPLORE_ITEMS;

  const renderPhotoCard = (
    item: ExploreFeatureItem,
    cardStyle: object,
    isFeaturedLarge: boolean
  ) => (
    <Pressable
      key={item.key}
      onPress={() => onSelectFeature(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${item.description}`}
      style={({ pressed }) => [
        styles.photoCard,
        Shadows.subtle,
        cardStyle,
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
          colors={
            isFeaturedLarge
              ? [
                  'rgba(25, 55, 45, 0.48)',
                  'rgba(25, 55, 45, 0.04)',
                  'rgba(25, 55, 45, 0.24)',
                  'rgba(25, 55, 45, 0.88)',
                ]
              : [
                  'rgba(25, 55, 45, 0.52)',
                  'rgba(25, 55, 45, 0.08)',
                  'rgba(25, 55, 45, 0.42)',
                  'rgba(25, 55, 45, 0.90)',
                ]
          }
          locations={[0, 0.28, 0.56, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradientLayer]}
          pointerEvents="none"
        />

        <View
          style={[
            styles.cardOverlay,
            isFeaturedLarge ? styles.cardOverlayLarge : null,
            !isDesktop && !isTablet ? styles.cardOverlayMobile : null,
          ]}>
          <View style={styles.cardTopMeta}>
            <Text style={styles.cardEyebrow}>{item.eyebrow}</Text>
            <View style={styles.cornerArrowBadge}>
              <ArrowUpRight size={15} color={Colors.white} strokeWidth={2.1} />
            </View>
          </View>

          <View style={styles.cardBottomCopy}>
            <Text
              style={[
                styles.cardTitle,
                isFeaturedLarge ? styles.cardTitleLarge : null,
                !isDesktop && !isTablet ? styles.cardTitleMobile : null,
              ]}>
              {item.title}
            </Text>
            <Text
              style={[
                styles.cardDescription,
                isFeaturedLarge ? styles.cardDescriptionLarge : null,
                !isDesktop && !isTablet ? styles.cardDescriptionMobile : null,
              ]}>
              {item.description}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );

  // Mobile (< 640px): starts flush within visible content area, peeks next card on right
  const mobileCardWidth = Math.max(246, Math.round((width - Spacing.lg * 2) * 0.80));

  return (
    <View style={styles.section} accessibilityLabel="Explore and discover">
      <View style={styles.sectionHeader}>
        <View style={styles.headerTextGroup}>
          <Text style={styles.sectionEyebrow}>EXPLORE & DISCOVER</Text>
          <Text
            style={[
              isDesktop || isTablet
                ? DashboardTypography.sectionHeadingDesktop
                : DashboardTypography.sectionHeadingMobile,
              styles.sectionHeading,
            ]}>
            Curated Wellness Themes
          </Text>
        </View>
        <Text style={styles.sectionTagline}>Practice · Nourish · Restore</Text>
      </View>

      {isDesktop || isTablet ? (
        <View style={[styles.asymmetricGrid, isTablet ? styles.tabletGrid : null]}>
          <View style={styles.leftFeaturedColumn}>
            {renderPhotoCard(featuredItem, styles.largeCardHeight, true)}
          </View>

          <View style={styles.rightSupportColumn}>
            {renderPhotoCard(nourishmentItem, styles.smallCardHeight, false)}
            {renderPhotoCard(mindfulItem, styles.smallCardHeight, false)}
          </View>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          contentContainerStyle={styles.mobileCarouselContent}
          style={styles.mobileCarousel}>
          {EXPLORE_ITEMS.map((item) =>
            renderPhotoCard(item, { width: mobileCardWidth, height: 236 }, false)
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
    color: Colors.terracottaAccessible,
  },
  sectionHeading: {
    color: Colors.textPrimary,
  },
  sectionTagline: {
    fontFamily: FontFamilies.editorialItalic,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.deepGreen,
  },
  // Desktop & Tablet asymmetric 56% / 44%
  asymmetricGrid: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.lg,
  },
  tabletGrid: {
    gap: Spacing.base,
  },
  leftFeaturedColumn: {
    width: '56%',
  },
  rightSupportColumn: {
    flex: 1,
    gap: Spacing.lg,
  },
  largeCardHeight: {
    height: 356,
  },
  smallCardHeight: {
    height: 168,
  },
  photoCard: {
    borderRadius: Radii.hero,
    overflow: 'hidden',
    backgroundColor: Colors.deepGreen,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  cardPressed: {
    opacity: 0.9,
  },
  cardImageBg: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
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
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base + 2,
    justifyContent: 'space-between',
  },
  cardOverlayLarge: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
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
    ...DashboardTypography.eyebrow,
    color: Colors.mutedGold,
  },
  cornerArrowBadge: {
    width: 30,
    height: 30,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(25, 55, 45, 0.56)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottomCopy: {
    gap: 4,
    maxWidth: 440,
  },
  cardTitle: {
    ...DashboardTypography.cardHeading,
    color: Colors.white,
  },
  cardTitleLarge: {
    ...DashboardTypography.sectionHeadingDesktop,
    color: Colors.white,
  },
  cardTitleMobile: {
    ...DashboardTypography.cardHeading,
    color: Colors.white,
  },
  cardDescription: {
    ...DashboardTypography.bodyCompact,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(248, 247, 242, 0.92)',
  },
  cardDescriptionLarge: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(248, 247, 242, 0.94)',
  },
  cardDescriptionMobile: {
    ...DashboardTypography.bodyCompact,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(248, 247, 242, 0.92)',
  },
  // Mobile horizontal carousel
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
