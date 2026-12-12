import {
  ArrowLeft,
  Check,
  Compass,
  PlayCircle,
  ScanLine,
  ShieldAlert,
} from 'lucide-react-native';
import React, { useEffect, useMemo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { YogaPoseCard } from '@/components/yoga/YogaPoseCard';
import { YogaPoseMedia } from '@/components/yoga/YogaPoseMedia';
import { YOGA_POSES } from '@/data/yogaCatalog';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, DashboardTypography, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import {
  findYogaPoseById,
  formatYogaDifficultyLabel,
  getRelatedYogaPoses,
  getYogaDifficultySurface,
} from '@/utils/yogaHelpers';

interface YogaPoseDetailsScreenProps {
  poseId?: string | null;
}

export function YogaPoseDetailsScreen({ poseId }: YogaPoseDetailsScreenProps) {
  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToPoseDetails,
    navigateToPoseCorrection,
    navigateToGuidedPractice,
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const { isDesktop, isTablet } = useResponsiveLayout();

  const pose = useMemo(() => findYogaPoseById(YOGA_POSES, poseId), [poseId]);
  const relatedPoses = useMemo(
    () => (pose ? getRelatedYogaPoses(YOGA_POSES, pose) : []),
    [pose]
  );

  useEffect(() => {
    clearNotice();
  }, [poseId, clearNotice]);

  const handleGuidedPracticePress = () => {
    navigateToGuidedPractice({ poseId: pose?.id });
  };

  const handlePoseCorrectionPress = () => {
    navigateToPoseCorrection(pose?.id);
  };

  return (
    <DashboardShell
      activeNavKey="yoga"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {() => (
        <View style={[styles.container, !isDesktop ? styles.containerMobile : null]}>
          {/* Top Breadcrumb Navigation */}
          <View style={styles.breadcrumbRow}>
            <Pressable
              onPress={() => navigateToRoute('/yoga-library')}
              accessibilityRole="button"
              accessibilityLabel="Back to Yoga Library"
              style={({ pressed }) => [
                styles.backPill,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <ArrowLeft size={15} color={Colors.forestGreen} strokeWidth={2.1} />
              <Text style={styles.backPillText}>Back to Yoga Library</Text>
            </Pressable>
          </View>

          {!pose ? (
            <View style={[styles.notFoundCard, Shadows.subtle]} accessibilityLabel="Pose not found">
              <View style={styles.notFoundIconBox}>
                <Compass size={22} color={Colors.forestGreen} strokeWidth={1.9} />
              </View>
              <Text style={styles.notFoundTitle}>Pose not found</Text>
              <Text style={styles.notFoundDescription}>
                We could not find a posture matching that identifier in the current Yoga Library.
                Return to the catalogue to browse available poses.
              </Text>
              <View style={styles.notFoundActions}>
                <Pressable
                  onPress={() => navigateToRoute('/yoga-library')}
                  accessibilityRole="button"
                  accessibilityLabel="Return to Yoga Library"
                  style={({ pressed }) => [
                    styles.primaryButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.primaryButtonLabel}>Browse Yoga Library</Text>
                </Pressable>

                <Pressable
                  onPress={() => navigateToRoute('/yoga')}
                  accessibilityRole="button"
                  accessibilityLabel="Return to Yoga Studio"
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.secondaryButtonLabel}>Go to Yoga Studio</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <>
              {/* A. Pose Hero + B. Overview + Practice Actions */}
              <View style={[styles.heroCard, isDesktop ? styles.heroCardDesktop : null, Shadows.subtle]}>
                <View
                  style={[
                    styles.heroMedia,
                    isDesktop
                      ? styles.heroMediaDesktop
                      : isTablet
                        ? styles.heroMediaTablet
                        : styles.heroMediaMobile,
                  ]}>
                  <YogaPoseMedia
                    image={pose.image}
                    imagePosition={pose.imagePosition}
                    accessibilityLabel={pose.accessibilityLabel}
                    imageStyle={styles.heroImage}
                  />
                </View>

                <View style={[styles.heroBody, isDesktop ? styles.heroBodyDesktop : null]}>
                  <View style={styles.heroTopContent}>
                    <View style={styles.metaPillsRow}>
                      <View style={styles.categoryPill}>
                        <Text style={styles.categoryPillText}>{pose.categoryLabel}</Text>
                      </View>
                      <View
                        style={[
                          styles.difficultyPill,
                          { backgroundColor: getYogaDifficultySurface(pose.level) },
                        ]}>
                        <Text style={styles.difficultyPillText}>
                          {formatYogaDifficultyLabel(pose.level)}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.titleBlock}>
                      <Text
                        accessibilityRole="header"
                        style={
                          isDesktop
                            ? DashboardTypography.mainGreetingDesktop
                            : isTablet
                              ? DashboardTypography.mainGreetingTablet
                              : DashboardTypography.mainGreetingMobile
                        }>
                        {pose.englishName}
                      </Text>
                      <Text style={styles.sanskritTitle}>{pose.sanskritName}</Text>
                    </View>

                    <Text style={styles.overviewText}>{pose.overview}</Text>

                    <View style={styles.focusStrip}>
                      <Text style={styles.focusEyebrow}>PRIMARY FOCUS</Text>
                      <Text style={styles.focusValue}>{pose.focusArea}</Text>
                    </View>
                  </View>

                  <View style={styles.practiceActionsRow}>
                    <Pressable
                      onPress={handlePoseCorrectionPress}
                      accessibilityRole="button"
                      accessibilityLabel="AI Pose Correction"
                      style={({ pressed }) => [
                        styles.primaryButton,
                        Shadows.button,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <ScanLine size={16} color={Colors.white} strokeWidth={2} />
                      <Text style={styles.primaryButtonLabel}>AI Pose Correction</Text>
                    </Pressable>

                    <Pressable
                      onPress={handleGuidedPracticePress}
                      accessibilityRole="button"
                      accessibilityLabel="Explore Guided Practice"
                      style={({ pressed }) => [
                        styles.secondaryButton,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <PlayCircle size={16} color={Colors.forestGreen} strokeWidth={2} />
                      <Text style={styles.secondaryButtonLabel}>Explore Guided Practice</Text>
                    </Pressable>
                  </View>
                </View>
              </View>

              <DashboardNoticeBar
                notice={notice}
                onDismiss={clearNotice}
                onPreviewLogin={navigateToLoginPreview}
              />

              {/* C. How to Practise + D. Alignment Guidance */}
              <View style={[styles.twoColRow, !isDesktop ? styles.stackCol : null]}>
                <View style={[styles.sectionCard, isDesktop ? styles.primaryCol : null, Shadows.subtle]}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardEyebrow}>STEP-BY-STEP</Text>
                    <Text style={styles.cardHeading}>How to Practise</Text>
                  </View>

                  <View style={styles.stepsList}>
                    {pose.steps.map((step, index) => (
                      <View key={step} style={styles.stepItem}>
                        <View style={styles.stepBadge}>
                          <Text style={styles.stepBadgeText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.stepText}>{step}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={[styles.sectionCard, isDesktop ? styles.secondaryCol : null, Shadows.subtle]}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardEyebrow}>FORM CUES</Text>
                    <Text style={styles.cardHeading}>Alignment Guidance</Text>
                  </View>

                  <View style={styles.cuesList}>
                    {pose.alignmentCues.map((cue) => (
                      <View key={cue} style={styles.cueItem}>
                        <View style={styles.cueIconCircle}>
                          <Check size={13} color={Colors.forestGreen} strokeWidth={2.3} />
                        </View>
                        <Text style={styles.cueText}>{cue}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              {/* E. Benefits + F. Precautions & Modifications */}
              <View style={[styles.twoColRow, !isDesktop ? styles.stackCol : null]}>
                <View style={[styles.sectionCard, styles.equalCol, Shadows.subtle]}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardEyebrow}>MINDFUL SUPPORT</Text>
                    <Text style={styles.cardHeading}>Potential Benefits</Text>
                  </View>

                  <View style={styles.bulletList}>
                    {pose.benefits.map((benefit) => (
                      <View key={benefit} style={styles.bulletItem}>
                        <View style={styles.sageDot} />
                        <Text style={styles.bulletText}>{benefit}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={[styles.precautionsCard, styles.equalCol, Shadows.subtle]}>
                  <View style={styles.precautionsHeader}>
                    <View style={styles.precautionIconBox}>
                      <ShieldAlert size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                    </View>
                    <View style={[styles.cardHeader, styles.precautionsHeaderText]}>
                      <Text style={styles.cardEyebrow}>SAFE PRACTICE</Text>
                      <Text style={styles.cardHeading}>Precautions &amp; Modifications</Text>
                    </View>
                  </View>

                  <View style={styles.bulletList}>
                    {pose.precautions.map((note) => (
                      <View key={note} style={styles.bulletItem}>
                        <View style={styles.goldDot} />
                        <Text style={styles.bulletText}>{note}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              {/* G. Related Poses */}
              {relatedPoses.length > 0 ? (
                <View style={styles.relatedSection} accessibilityLabel="Related yoga poses">
                  <View style={styles.relatedHeader}>
                    <Text style={styles.cardEyebrow}>CONTINUE EXPLORING</Text>
                    <Text
                      style={
                        isDesktop
                          ? DashboardTypography.sectionHeadingDesktop
                          : DashboardTypography.sectionHeadingMobile
                      }>
                      Related Poses
                    </Text>
                  </View>

                  <View style={[styles.relatedGrid, !isDesktop && !isTablet ? styles.relatedGridMobile : null]}>
                    {relatedPoses.map((related) => (
                      <YogaPoseCard
                        key={related.id}
                        pose={related}
                        imageHeight={isDesktop ? 190 : isTablet ? 182 : 188}
                        cardStyle={
                          isDesktop
                            ? styles.relatedCardDesktop
                            : isTablet
                              ? styles.relatedCardTablet
                              : styles.relatedCardMobile
                        }
                        onPress={(selected) => navigateToPoseDetails(selected.id)}
                      />
                    ))}
                  </View>
                </View>
              ) : null}
            </>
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
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  backPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.forestGreen,
  },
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
    minHeight: 376,
  },
  heroMedia: {
    backgroundColor: Colors.warmSand,
    overflow: 'hidden',
  },
  heroMediaDesktop: {
    width: '44%',
    minHeight: 376,
  },
  heroMediaTablet: {
    width: '100%',
    height: 300,
  },
  heroMediaMobile: {
    width: '100%',
    height: 248,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroBody: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'space-between',
    gap: Spacing.lg,
  },
  heroBodyDesktop: {
    paddingHorizontal: Spacing.xl + 4,
    paddingVertical: Spacing.xl + 2,
  },
  heroTopContent: {
    gap: Spacing.md,
  },
  metaPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  categoryPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  categoryPillText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textSecondary,
  },
  difficultyPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  difficultyPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  titleBlock: {
    gap: 3,
  },
  sanskritTitle: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 23,
    lineHeight: 28,
    color: Colors.forestGreen,
  },
  overviewText: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
  },
  focusStrip: {
    paddingTop: Spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    gap: 2,
  },
  focusEyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.textMuted,
  },
  focusValue: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: Colors.textPrimary,
  },
  practiceActionsRow: {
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
    paddingHorizontal: Spacing.lg,
    minHeight: 46,
  },
  primaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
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
  secondaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.forestGreen,
  },
  twoColRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.lg,
  },
  stackCol: {
    flexDirection: 'column',
  },
  primaryCol: {
    flex: 1.25,
    minWidth: 0,
  },
  secondaryCol: {
    flex: 0.9,
    minWidth: 0,
  },
  equalCol: {
    flex: 1,
    minWidth: 0,
  },
  sectionCard: {
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  precautionsCard: {
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  precautionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  precautionsHeaderText: {
    flex: 1,
    minWidth: 0,
  },
  precautionIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm + 2,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeader: {
    gap: 3,
  },
  cardEyebrow: {
    ...DashboardTypography.eyebrow,
    color: Colors.forestGreen,
  },
  cardHeading: {
    ...DashboardTypography.sectionHeadingMobile,
    color: Colors.textPrimary,
  },
  stepsList: {
    gap: Spacing.md + 2,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepBadgeText: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 13,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  stepText: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  cuesList: {
    gap: Spacing.md,
  },
  cueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  cueIconCircle: {
    width: 24,
    height: 24,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  cueText: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textSecondary,
    flex: 1,
    minWidth: 0,
  },
  bulletList: {
    gap: Spacing.md,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  sageDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
    marginTop: 8,
  },
  goldDot: {
    width: 7,
    height: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.mutedGold,
    marginTop: 8,
  },
  bulletText: {
    ...DashboardTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  relatedSection: {
    width: '100%',
    gap: Spacing.base,
  },
  relatedHeader: {
    gap: 3,
  },
  relatedGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
  },
  relatedGridMobile: {
    flexDirection: 'column',
    gap: Spacing.base,
  },
  relatedCardDesktop: {
    width: '31.5%',
    flexGrow: 1,
    minWidth: 260,
  },
  relatedCardTablet: {
    width: '48%',
    flexGrow: 1,
    minWidth: 240,
  },
  relatedCardMobile: {
    width: '100%',
  },
  notFoundCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xxl,
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  notFoundIconBox: {
    width: 48,
    height: 48,
    borderRadius: Radii.input,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundTitle: {
    ...DashboardTypography.sectionHeadingDesktop,
    color: Colors.forestGreen,
  },
  notFoundDescription: {
    ...DashboardTypography.body,
    color: Colors.textSecondary,
    maxWidth: 520,
  },
  notFoundActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
    marginTop: Spacing.xs,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
