import { LinearGradient } from 'expo-linear-gradient';
import {
  Activity,
  ArrowRight,
  Droplets,
  Moon,
  Utensils,
  Wind,
} from 'lucide-react-native';
import React from 'react';
import {
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { useWellnessSession } from '@/context/WellnessSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

const HERO_IMAGE = require('@/assets/images/dashboard-sanctuary-hero.jpg');

export function WellnessScreen() {
  const {
    hydrationEntries,
    hydrationTargetMl,
    sleepEntries,
    activityEntries,
    nutritionNotes,
  } = useWellnessSession();

  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToLoginPreview,
  } = useDashboardNavigation('wellness');

  const sessionHydrationMl = hydrationEntries.reduce((sum, item) => sum + item.amountMl, 0);
  const latestSleep = sleepEntries[0] ?? null;
  const sessionActivityMinutes = activityEntries.reduce(
    (sum, item) => sum + item.durationMinutes,
    0
  );

  return (
    <DashboardShell
      activeNavKey="wellness"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          {/* Expressive Peach-to-Sand Editorial Hero */}
          <LinearGradient
            colors={[Colors.peachSoft, Colors.warmSand]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.heroShell,
              isDesktop ? styles.heroShellDesktop : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.heroTextCol}>
              <Text style={isDesktop ? styles.heroTitleDesktop : styles.heroTitleMobile}>
                Everyday Balance & Nourishment
              </Text>
              <Text style={styles.heroBody}>
                Hydration, sleep, movement, nutrition, and breathwork.
              </Text>
            </View>

            <ImageBackground
              source={HERO_IMAGE}
              resizeMode="cover"
              style={isDesktop ? styles.heroPhotoDesktop : styles.heroPhotoMobile}
              imageStyle={styles.heroPhotoInner}
              accessibilityLabel="Serene wellness sanctuary with natural morning light">
              <LinearGradient
                colors={['rgba(25, 55, 45, 0.06)', 'rgba(25, 55, 45, 0.62)']}
                style={styles.heroPhotoOverlay}>
                <Text style={styles.heroPhotoCaption}>Five intentional daily pillars</Text>
              </LinearGradient>
            </ImageBackground>
          </LinearGradient>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          {/* Visually Distinct Pillar Surfaces */}
          <View style={isDesktop ? styles.desktopGrid : styles.mobileStack}>
            {/* 1. Hydration — Aqua Soft */}
            <Pressable
              onPress={() => navigateToRoute('/wellness-hydration', 'push')}
              accessibilityRole="button"
              accessibilityLabel="Open Hydration Tracker"
              style={({ pressed }) => [
                styles.pillarCard,
                styles.hydrationSurface,
                isDesktop ? styles.gridItemHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.cardTopRow}>
                <View style={[styles.iconBox, { backgroundColor: Colors.white }]}>
                  <Droplets size={19} color={Colors.aquaAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Hydration Tracker</Text>
              </View>
              <Text style={styles.cardStatus}>
                {hydrationEntries.length > 0
                  ? `${sessionHydrationMl} ml logged${
                      hydrationTargetMl ? ` · Target ${hydrationTargetMl} ml` : ''
                    }`
                  : 'No water intake logged yet'}
              </Text>
              <View style={styles.cardActionRow}>
                <Text style={[styles.cardActionText, { color: Colors.aquaAccessible }]}>
                  Open Hydration Tracker
                </Text>
                <ArrowRight size={15} color={Colors.aquaAccessible} strokeWidth={2} />
              </View>
            </Pressable>

            {/* 2. Sleep — Lavender Wash */}
            <Pressable
              onPress={() => navigateToRoute('/wellness-sleep', 'push')}
              accessibilityRole="button"
              accessibilityLabel="Open Sleep Tracker"
              style={({ pressed }) => [
                styles.pillarCard,
                styles.sleepSurface,
                isDesktop ? styles.gridItemHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.cardTopRow}>
                <View style={[styles.iconBox, { backgroundColor: Colors.white }]}>
                  <Moon size={19} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Sleep Tracker</Text>
              </View>
              <Text style={styles.cardStatus}>
                {latestSleep
                  ? `Latest manual entry: ${latestSleep.durationHours}h ${latestSleep.durationMinutes}m`
                  : 'No sleep records yet'}
              </Text>
              <View style={styles.cardActionRow}>
                <Text style={[styles.cardActionText, { color: Colors.lavenderAccessible }]}>
                  Open Sleep Tracker
                </Text>
                <ArrowRight size={15} color={Colors.lavenderAccessible} strokeWidth={2} />
              </View>
            </Pressable>

            {/* 3. Physical Activity — Sage Soft */}
            <Pressable
              onPress={() => navigateToRoute('/wellness-activity', 'push')}
              accessibilityRole="button"
              accessibilityLabel="Open Activity Tracker"
              style={({ pressed }) => [
                styles.pillarCard,
                styles.activitySurface,
                isDesktop ? styles.gridItemHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.cardTopRow}>
                <View style={[styles.iconBox, { backgroundColor: Colors.white }]}>
                  <Activity size={19} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Activity Tracker</Text>
              </View>
              <Text style={styles.cardStatus}>
                {activityEntries.length > 0
                  ? `${activityEntries.length} session(s) · ${sessionActivityMinutes} min logged`
                  : 'No activity sessions logged yet'}
              </Text>
              <View style={styles.cardActionRow}>
                <Text style={[styles.cardActionText, { color: Colors.forestGreen }]}>
                  Open Activity Tracker
                </Text>
                <ArrowRight size={15} color={Colors.forestGreen} strokeWidth={2} />
              </View>
            </Pressable>

            {/* 4. Nutrition — Peach Soft */}
            <Pressable
              onPress={() => navigateToRoute('/wellness-nutrition', 'push')}
              accessibilityRole="button"
              accessibilityLabel="Open Nutrition"
              style={({ pressed }) => [
                styles.pillarCard,
                styles.nutritionSurface,
                isDesktop ? styles.gridItemHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <View style={styles.cardTopRow}>
                <View style={[styles.iconBox, { backgroundColor: Colors.white }]}>
                  <Utensils size={19} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Nutrition</Text>
              </View>
              <Text style={styles.cardStatus}>
                {nutritionNotes.length > 0
                  ? `${nutritionNotes.length} meal note(s) · Awaiting diet sync`
                  : "Awaiting Aakanksha's nutrition & diet integration"}
              </Text>
              <View style={styles.cardActionRow}>
                <Text style={[styles.cardActionText, { color: Colors.terracottaAccessible }]}>
                  Open Nutrition
                </Text>
                <ArrowRight size={15} color={Colors.terracottaAccessible} strokeWidth={2} />
              </View>
            </Pressable>
          </View>

          {/* 5. Mindfulness & Recovery — Immersive Deep Green to Lavender Sanctuary Band */}
          <Pressable
            onPress={() => navigateToRoute('/wellness-mindfulness', 'push')}
            accessibilityRole="button"
            accessibilityLabel="Open Mindfulness & Recovery"
            style={({ pressed }) => [
              styles.mindfulBannerWrap,
              Platform.OS === 'web' ? Shadows.subtle : null,
              pressed ? styles.pressed : null,
              Platform.OS === 'web' ? (styles.webPointer as object) : null,
            ]}>
            <LinearGradient
              colors={[Colors.deepGreen, '#38464E', Colors.lavenderAccessible]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mindfulOverlay}>
              <View style={styles.mindfulRingDecor}>
                <Wind size={24} color={Colors.white} strokeWidth={1.8} />
              </View>
              <View style={styles.mindfulCopy}>
                <Text style={styles.mindfulTitle}>Mindfulness & Recovery</Text>
                <Text style={styles.mindfulBody}>
                  Standalone breathing timer, relaxation pauses, and recovery guidance.
                </Text>
              </View>
              <View style={styles.mindfulCta}>
                <Text style={styles.mindfulCtaLabel}>Open Mindfulness & Recovery</Text>
                <ArrowRight size={16} color={Colors.forestGreen} strokeWidth={2.1} />
              </View>
            </LinearGradient>
          </Pressable>
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    width: '100%',
    gap: Spacing.lg + 4,
  },
  heroShell: {
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: 'rgba(196, 125, 90, 0.25)',
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  heroShellDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroTextCol: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.sm,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    letterSpacing: 1.2,
    color: Colors.terracottaAccessible,
  },
  heroTitleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 30,
    lineHeight: 36,
    color: Colors.deepGreen,
  },
  heroTitleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 24,
    lineHeight: 30,
    color: Colors.deepGreen,
  },
  terracottaRule: {
    width: 40,
    height: 2,
    borderRadius: Radii.pill,
    backgroundColor: Colors.terracotta,
    marginVertical: 2,
  },
  heroQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 20,
    lineHeight: 26,
    color: Colors.forestGreen,
  },
  heroBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  heroPhotoDesktop: {
    width: 280,
    height: 186,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  heroPhotoMobile: {
    width: '100%',
    height: 164,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  heroPhotoInner: {
    borderRadius: Radii.card,
  },
  heroPhotoOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: Spacing.md,
  },
  heroPhotoCaption: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.white,
  },
  desktopGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  mobileStack: {
    gap: Spacing.md + 2,
  },
  gridItemHalf: {
    width: '48.6%',
  },
  pillarCard: {
    borderRadius: Radii.card,
    borderWidth: 1,
    padding: Spacing.xl,
    gap: Spacing.sm + 4,
    justifyContent: 'space-between',
  },
  hydrationSurface: {
    backgroundColor: Colors.aquaSoft,
    borderColor: 'rgba(36, 100, 115, 0.2)',
  },
  sleepSurface: {
    backgroundColor: Colors.lavenderSoft,
    borderColor: 'rgba(91, 81, 120, 0.2)',
  },
  activitySurface: {
    backgroundColor: Colors.sageSoft,
    borderColor: 'rgba(36, 75, 60, 0.18)',
  },
  nutritionSurface: {
    backgroundColor: Colors.peachSoft,
    borderColor: 'rgba(159, 92, 61, 0.22)',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
  },
  cardTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  cardStatus: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  cardActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 4,
  },
  cardActionText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
  },
  mindfulBannerWrap: {
    borderRadius: Radii.hero,
    overflow: 'hidden',
  },
  mindfulOverlay: {
    padding: Spacing.xl + 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  mindfulRingDecor: {
    width: 60,
    height: 60,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mindfulCopy: {
    flex: 1,
    minWidth: 220,
    gap: 5,
  },
  mindfulBadgeText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.1,
    color: 'rgba(255, 255, 255, 0.86)',
  },
  mindfulTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 28,
    color: Colors.white,
  },
  mindfulBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255, 255, 255, 0.9)',
    maxWidth: 540,
  },
  mindfulCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.white,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 5,
  },
  mindfulCtaLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.forestGreen,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
