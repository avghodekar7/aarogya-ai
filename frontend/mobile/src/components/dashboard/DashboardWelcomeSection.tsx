import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight } from 'lucide-react-native';
import React from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import {
  BRAND_TAGLINE,
  Colors,
  DashboardTypography,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';

const DASHBOARD_HERO_IMAGE = require('@/assets/images/dashboard-sanctuary-hero.jpg');

interface DashboardWelcomeSectionProps {
  greeting: string;
  currentDate: string;
  onExploreYogaPress: () => void;
}

export function DashboardWelcomeSection({
  greeting,
  currentDate,
  onExploreYogaPress,
}: DashboardWelcomeSectionProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  if (isDesktop) {
    return (
      <View style={[styles.heroCard, styles.heroCardDesktop, Shadows.subtle]}>
        {/* Left editorial welcome suite */}
        <View style={styles.desktopCopyZone}>
          <View style={styles.dateRow}>
            <View style={styles.accentDot} />
            <Text style={styles.dateEyebrow} numberOfLines={1}>
              TODAY · {currentDate.toUpperCase()}
            </Text>
          </View>

          <View style={styles.desktopMainCopy}>
            <Text accessibilityRole="header" style={styles.greetingDesktop}>
              {greeting}
            </Text>
            <Text style={styles.supportingDesktop}>
              Make today a little healthier, one mindful movement at a time.
            </Text>

            <View style={styles.ctaRow}>
              <Pressable
                onPress={onExploreYogaPress}
                accessibilityRole="button"
                accessibilityLabel="Explore Yoga"
                style={({ pressed }) => [
                  styles.exploreButton,
                  Shadows.button,
                  pressed ? styles.exploreButtonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.exploreButtonLabel}>Explore Yoga</Text>
                <ArrowRight size={16} color={Colors.white} strokeWidth={2.2} />
              </Pressable>
            </View>
          </View>

          <View style={styles.editorialFooter}>
            <View style={styles.goldRule} />
            <Text style={styles.editorialTaglineDesktop}>{BRAND_TAGLINE}</Text>
          </View>
        </View>

        {/* Right sanctuary photography panel */}
        <View style={styles.desktopMediaZone}>
          <ImageBackground
            source={DASHBOARD_HERO_IMAGE}
            resizeMode="cover"
            style={styles.heroImageBg}
            imageStyle={styles.heroImageStyle}
            accessibilityLabel="Golden sunrise behind a serene seated meditation practice">
            <LinearGradient
              colors={['rgba(25, 55, 45, 0.05)', 'rgba(25, 55, 45, 0.18)', 'rgba(25, 55, 45, 0.80)']}
              locations={[0, 0.45, 1]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={[StyleSheet.absoluteFill, styles.gradientLayer]}
              pointerEvents="none"
            />
            <View style={styles.mediaOverlayContent}>
              <Text style={styles.mediaEyebrow}>AAROGYA STUDIO</Text>
              <Text style={styles.mediaCaption}>Stillness before every mindful breath</Text>
            </View>
          </ImageBackground>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.heroCard, Shadows.subtle]}>
      <View style={[styles.mobileMediaTop, isTablet ? styles.tabletMediaTop : null]}>
        <ImageBackground
          source={DASHBOARD_HERO_IMAGE}
          resizeMode="cover"
          style={styles.heroImageBg}
          imageStyle={styles.heroImageStyle}
          accessibilityLabel="Golden sunrise behind a serene seated meditation practice">
          <LinearGradient
            colors={['rgba(25, 55, 45, 0.08)', 'rgba(25, 55, 45, 0.76)']}
            locations={[0.2, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={[StyleSheet.absoluteFill, styles.gradientLayer]}
            pointerEvents="none"
          />
          <View style={styles.mobileMediaContent}>
            <Text
              style={[
                styles.mobileEditorialQuote,
                isTablet ? styles.tabletEditorialQuote : null,
              ]}>
              {BRAND_TAGLINE}
            </Text>
          </View>
        </ImageBackground>
      </View>

      <View style={[styles.mobileCopyZone, isTablet ? styles.tabletCopyZone : null]}>
        <View style={styles.dateRow}>
          <View style={styles.accentDot} />
          <Text
            numberOfLines={1}
            style={[styles.dateEyebrow, !isTablet ? styles.dateEyebrowMobile : null]}>
            TODAY · {currentDate.toUpperCase()}
          </Text>
        </View>

        <Text
          accessibilityRole="header"
          style={[
            isTablet
              ? DashboardTypography.mainGreetingTablet
              : DashboardTypography.mainGreetingMobile,
            styles.greetingMobile,
          ]}>
          {greeting}
        </Text>

        <Text style={[styles.supportingMobile, isTablet ? styles.supportingTablet : null]}>
          Make today a little healthier, one mindful movement at a time.
        </Text>

        <View style={styles.mobileCtaRow}>
          <Pressable
            onPress={onExploreYogaPress}
            accessibilityRole="button"
            accessibilityLabel="Explore Yoga"
            style={({ pressed }) => [
              styles.exploreButton,
              styles.exploreButtonMobile,
              Shadows.button,
              pressed ? styles.exploreButtonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.exploreButtonLabel}>Explore Yoga</Text>
            <ArrowRight size={16} color={Colors.white} strokeWidth={2.2} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    overflow: 'hidden',
  },
  heroCardDesktop: {
    flexDirection: 'row',
    minHeight: 336,
  },
  desktopCopyZone: {
    width: '58%',
    paddingHorizontal: Spacing.xl + 4,
    paddingVertical: Spacing.xl + 4,
    justifyContent: 'space-between',
    gap: Spacing.base,
    backgroundColor: Colors.white,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  accentDot: {
    width: 6,
    height: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.terracotta,
  },
  dateEyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.terracottaAccessible,
    flexShrink: 1,
  },
  dateEyebrowMobile: {
    ...DashboardTypography.eyebrowCompact,
  },
  desktopMainCopy: {
    gap: Spacing.sm + 2,
  },
  greetingDesktop: {
    ...DashboardTypography.mainGreetingDesktop,
    color: Colors.textPrimary,
  },
  supportingDesktop: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
  },
  ctaRow: {
    marginTop: Spacing.xs + 2,
    flexDirection: 'row',
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg + 2,
    minHeight: 48,
  },
  exploreButtonMobile: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.lg + 2,
    minHeight: 48,
  },
  exploreButtonPressed: {
    backgroundColor: Colors.deepGreen,
  },
  exploreButtonLabel: {
    ...DashboardTypography.button,
    color: Colors.white,
  },
  editorialFooter: {
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    gap: 6,
  },
  goldRule: {
    width: 30,
    height: 1.5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.mutedGold,
  },
  editorialTaglineDesktop: {
    ...DashboardTypography.editorialQuote,
    color: Colors.deepGreen,
  },
  desktopMediaZone: {
    width: '42%',
    minHeight: 336,
    backgroundColor: Colors.deepGreen,
  },
  heroImageBg: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  heroImageStyle: {
    zIndex: 0,
    width: '100%',
    height: '100%',
  },
  gradientLayer: {
    zIndex: 1,
  },
  mediaOverlayContent: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    gap: 3,
  },
  mediaEyebrow: {
    ...DashboardTypography.eyebrow,
    fontSize: 10.5,
    lineHeight: 14,
    color: Colors.mutedGold,
  },
  mediaCaption: {
    ...DashboardTypography.editorialQuoteOverlay,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.white,
  },
  // Mobile & Tablet hero layout
  mobileMediaTop: {
    width: '100%',
    height: 168,
    backgroundColor: Colors.deepGreen,
  },
  tabletMediaTop: {
    height: 244,
  },
  mobileMediaContent: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md + 2,
  },
  mobileEditorialQuote: {
    ...DashboardTypography.editorialQuoteOverlay,
    color: Colors.white,
  },
  tabletEditorialQuote: {
    fontSize: 23,
    lineHeight: 29,
  },
  mobileCopyZone: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.base + 2,
    gap: Spacing.xs + 3,
    backgroundColor: Colors.white,
  },
  tabletCopyZone: {
    paddingHorizontal: Spacing.xl + 4,
    paddingVertical: Spacing.xl,
    gap: Spacing.sm + 2,
  },
  greetingMobile: {
    color: Colors.textPrimary,
    marginTop: 1,
  },
  supportingMobile: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
  supportingTablet: {
    ...DashboardTypography.body,
  },
  mobileCtaRow: {
    marginTop: Spacing.xs + 2,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
