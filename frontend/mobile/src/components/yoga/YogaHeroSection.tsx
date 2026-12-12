import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, ScanLine } from 'lucide-react-native';
import React from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

const YOGA_HERO_IMAGE = require('@/assets/images/yoga-home-hero.jpg');

interface YogaHeroSectionProps {
  onExploreStylesPress: () => void;
  onPoseGuidePress: () => void;
}

export function YogaHeroSection({
  onExploreStylesPress,
  onPoseGuidePress,
}: YogaHeroSectionProps) {
  const { isDesktop, isTablet } = useResponsiveLayout();

  if (isDesktop) {
    return (
      <View style={[styles.heroCard, styles.heroCardDesktop, Shadows.subtle]}>
        <View style={styles.desktopCopyZone}>
          <View style={styles.eyebrowRow}>
            <View style={styles.accentDot} />
            <Text style={styles.eyebrow}>YOGA STUDIO · PRACTICE WITH CLARITY</Text>
          </View>

          <View style={styles.mainCopyBlock}>
            <Text accessibilityRole="header" style={styles.titleDesktop}>
              Root your breath, refine every posture.
            </Text>
            <Text style={styles.supportingBody}>
              Classical styles and mindful alignment pathways shaped around your breath.
            </Text>

            <View style={styles.ctaRow}>
              <Pressable
                onPress={onExploreStylesPress}
                accessibilityRole="button"
                accessibilityLabel="Browse Yoga Practices"
                style={({ pressed }) => [
                  styles.primaryButton,
                  Shadows.button,
                  pressed ? styles.primaryButtonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Text style={styles.primaryButtonLabel}>Browse Practices</Text>
                <ArrowRight size={16} color={Colors.white} strokeWidth={2.2} />
              </Pressable>

              <Pressable
                onPress={onPoseGuidePress}
                accessibilityRole="button"
                accessibilityLabel="Learn about AI Pose Correction"
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed ? styles.secondaryButtonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <ScanLine size={16} color={Colors.forestGreen} strokeWidth={2} />
                <Text style={styles.secondaryButtonLabel}>AI Pose Guide</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.editorialFooter}>
            <View style={styles.goldRule} />
            <Text style={styles.editorialQuote}>
              Sthira sukham asanam — posture should be steady and comfortable.
            </Text>
          </View>
        </View>

        <View style={styles.desktopMediaZone}>
          <ImageBackground
            source={YOGA_HERO_IMAGE}
            resizeMode="cover"
            style={styles.heroImageBg}
            imageStyle={styles.heroImageStyle}
            accessibilityLabel="Yoga practitioner demonstrating Natarajasana (Dancer Pose) in a sunlit outdoor setting">
            <LinearGradient
              colors={['rgba(25, 55, 45, 0.06)', 'rgba(25, 55, 45, 0.20)', 'rgba(25, 55, 45, 0.80)']}
              locations={[0, 0.48, 1]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={[StyleSheet.absoluteFill, styles.gradientLayer]}
              pointerEvents="none"
            />
            <View style={styles.mediaOverlayContent}>
              <Text style={styles.mediaEyebrow}>ASANA &amp; PRANA</Text>
              <Text style={styles.mediaCaption}>Unhurried alignment shaped around your breath</Text>
            </View>
          </ImageBackground>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.heroCard, Shadows.subtle]}>
      <ImageBackground
        source={YOGA_HERO_IMAGE}
        resizeMode="cover"
        style={[styles.mobileMediaTop, isTablet ? styles.tabletMediaTop : null]}
        imageStyle={styles.heroImageStyle}
        accessibilityLabel="Yoga practitioner demonstrating Natarajasana (Dancer Pose) in a sunlit outdoor setting">
        <LinearGradient
          colors={['rgba(25, 55, 45, 0.08)', 'rgba(25, 55, 45, 0.78)']}
          locations={[0.35, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradientLayer]}
          pointerEvents="none"
        />
        <View style={styles.mobileMediaContent}>
          <Text style={styles.mediaEyebrow}>ASANA &amp; PRANA</Text>
          <Text style={styles.mobileMediaCaption}>
            Steadiness and ease in every mindful posture
          </Text>
        </View>
      </ImageBackground>

      <View style={[styles.mobileCopyZone, isTablet ? styles.tabletCopyZone : null]}>
        <View style={styles.eyebrowRow}>
          <View style={styles.accentDot} />
          <Text style={styles.eyebrow}>YOGA STUDIO</Text>
        </View>

        <Text
          accessibilityRole="header"
          style={[
            isTablet ? DashboardTypography.mainGreetingTablet : DashboardTypography.mainGreetingMobile,
            styles.mobileHeading,
          ]}>
          Root your breath, refine every posture.
        </Text>

        <Text style={styles.supportingBodyMobile}>
          Classical styles and mindful alignment pathways shaped around your breath.
        </Text>

        <View style={styles.ctaRow}>
          <Pressable
            onPress={onExploreStylesPress}
            accessibilityRole="button"
            accessibilityLabel="Browse Yoga Practices"
            style={({ pressed }) => [
              styles.primaryButton,
              pressed ? styles.primaryButtonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <Text style={styles.primaryButtonLabel}>Browse Practices</Text>
            <ArrowRight size={16} color={Colors.white} strokeWidth={2.2} />
          </Pressable>

          <Pressable
            onPress={onPoseGuidePress}
            accessibilityRole="button"
            accessibilityLabel="Learn about AI Pose Correction"
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed ? styles.secondaryButtonPressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <ScanLine size={16} color={Colors.forestGreen} strokeWidth={2} />
            <Text style={styles.secondaryButtonLabel}>AI Pose Guide</Text>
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
    minHeight: 348,
  },
  desktopCopyZone: {
    width: '56%',
    paddingHorizontal: Spacing.xl + 4,
    paddingVertical: Spacing.xl + 2,
    justifyContent: 'space-between',
    gap: Spacing.base,
    backgroundColor: Colors.white,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  accentDot: {
    width: 6,
    height: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.mutedGold,
  },
  eyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  mainCopyBlock: {
    gap: Spacing.sm + 2,
  },
  titleDesktop: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.55,
    color: Colors.textPrimary,
  },
  supportingBody: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    maxWidth: 500,
  },
  supportingBodyMobile: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
  ctaRow: {
    marginTop: Spacing.xs + 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg + 2,
    minHeight: 46,
  },
  primaryButtonPressed: {
    backgroundColor: Colors.deepGreen,
  },
  primaryButtonLabel: {
    ...DashboardTypography.button,
    fontSize: 15,
    color: Colors.white,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.base + 2,
    minHeight: 46,
  },
  secondaryButtonPressed: {
    backgroundColor: Colors.warmSand,
  },
  secondaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.forestGreen,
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
  editorialQuote: {
    fontFamily: FontFamilies.editorialItalic,
    fontSize: 20,
    lineHeight: 26,
    color: Colors.deepGreen,
  },
  desktopMediaZone: {
    width: '44%',
    minHeight: 348,
    backgroundColor: Colors.deepGreen,
  },
  heroImageBg: {
    flex: 1,
    width: '100%',
    height: '100%',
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
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.lg + 2,
    gap: 4,
  },
  mediaEyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.mutedGold,
  },
  mediaCaption: {
    ...DashboardTypography.editorialQuoteOverlay,
    color: Colors.white,
  },
  mobileMediaTop: {
    width: '100%',
    height: 184,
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
    gap: 3,
  },
  mobileMediaCaption: {
    ...DashboardTypography.editorialQuoteOverlay,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.white,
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
  mobileHeading: {
    color: Colors.textPrimary,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
