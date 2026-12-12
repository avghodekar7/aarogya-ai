import { type Href, useRouter } from 'expo-router';
import {
  ArrowLeft,
  BookOpen,
  CameraOff,
  ChevronDown,
  ChevronUp,
  Compass,
  HelpCircle,
  LifeBuoy,
  MessageSquareDashed,
  Wrench,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

const GETTING_STARTED_ITEMS = [
  {
    title: 'Creating an account',
    detail:
      'Use Sign Up and Login screens to preview the flow. Account creation activates once FastAPI authentication connects.',
  },
  {
    title: 'Completing profile setup',
    detail:
      'Complete the 5-step onboarding flow or update details anytime from Profile.',
  },
  {
    title: 'Navigating the application',
    detail:
      'Use the desktop sidebar or mobile bottom bar to switch between Home, Yoga, Wellness, Progress, and Profile.',
  },
] as const;

const USING_APP_ITEMS = [
  {
    title: 'Yoga Library',
    detail:
      'Browse poses by category or difficulty and search in English, Sanskrit, or Hindi.',
  },
  {
    title: 'AI Pose Correction',
    detail:
      'Open the live camera preview and select a target pose. Automated posture scoring awaits ML backend integration.',
  },
  {
    title: 'Wellness Trackers',
    detail:
      'Log session entries for Hydration, Sleep, and Activity, preview meal photo upload, or use the offline Breathing Timer.',
  },
  {
    title: 'Viewing Progress',
    detail:
      'View charts across 7D, 30D, and 90D ranges. Trends populate automatically once backend history is connected.',
  },
] as const;

const FAQ_ITEMS = [
  {
    id: 'saved-data',
    question: 'Are my logged entries saved permanently?',
    answer:
      'Not yet. This is a frontend-first build, so entries recorded in Wellness, Profile, and Settings stay in your current session only until backend persistence is connected.',
  },
  {
    id: 'sleep-wearable',
    question: 'Does Sleep tracking connect to smartwatches or automatic monitoring?',
    answer:
      'No. Sleep tracking currently supports manual entry only for duration, sleep/wake times, and subjective quality.',
  },
  {
    id: 'nutrition-ai',
    question: 'Does Nutrition food photo analysis estimate calories right now?',
    answer:
      'You can select or capture a food photo and preview it, but calorie and nutrition estimation will activate after the image-analysis service is integrated.',
  },
  {
    id: 'pose-placeholder',
    question: 'Why do a few Yoga poses show a "Pose photo pending" placeholder?',
    answer:
      'Poses without a verified matching photograph display a clean placeholder instead of an inaccurate posture image until an authentic photograph is added.',
  },
] as const;

const TROUBLESHOOTING_ITEMS = [
  {
    title: 'Camera permissions',
    detail:
      'If Pose Correction or Nutrition camera access is blocked, enable camera permission in your browser site settings or device settings and retry.',
  },
  {
    title: 'Camera unavailable',
    detail:
      'When no webcam is detected or camera hardware is busy in another app, close other video apps and reload the screen.',
  },
  {
    title: 'Navigation issues',
    detail:
      'Use the Back button at the top of detail and utility screens, or switch directly via the sidebar or bottom tabs.',
  },
  {
    title: 'Display or layout issues',
    detail:
      'Aarogya AI adapts across desktop, tablet, and mobile widths. Reset browser zoom to 100% if cards appear cramped.',
  },
] as const;

export function HelpSupportScreen() {
  const router = useRouter();
  const {
    notice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToLoginPreview,
  } = useDashboardNavigation('help');

  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home' as Href);
    }
  };

  return (
    <DashboardShell
      activeNavKey="help"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <View style={styles.headerBar}>
            <Pressable
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={({ pressed }) => [
                styles.backPill,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <ArrowLeft size={16} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.backPillText}>Back</Text>
            </Pressable>

            <View style={styles.titleBlock}>
              <Text style={isDesktop ? styles.pageTitleDesktop : styles.pageTitleMobile}>
                Help & Support
              </Text>
              <Text style={styles.pageSubtitle}>
                Guides, FAQs, and troubleshooting for the current Aarogya AI release.
              </Text>
            </View>
          </View>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopGrid : styles.mobileStack}>
            {/* A. Getting Started */}
            <View
              style={[
                styles.sectionCard,
                styles.sageCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.white }]}>
                  <Compass size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <Text style={styles.sectionTitle}>Getting Started</Text>
              </View>

              <View style={styles.listStack}>
                {GETTING_STARTED_ITEMS.map((item) => (
                  <View key={item.title} style={styles.guideItem}>
                    <Text style={styles.guideTitle}>{item.title}</Text>
                    <Text style={styles.guideBody}>{item.detail}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* B. Using Aarogya AI */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.goldSoft }]}>
                  <BookOpen size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <Text style={styles.sectionTitle}>Using Aarogya AI</Text>
              </View>

              <View style={styles.listStack}>
                {USING_APP_ITEMS.map((item) => (
                  <View key={item.title} style={styles.guideItem}>
                    <Text style={styles.guideTitle}>{item.title}</Text>
                    <Text style={styles.guideBody}>{item.detail}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* C. Frequently Asked Questions */}
            <View
              style={[
                styles.sectionCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.lavenderSoft }]}>
                  <HelpCircle size={18} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
              </View>

              <View style={styles.faqList}>
                {FAQ_ITEMS.map((faq) => {
                  const expanded = expandedFaqId === faq.id;
                  return (
                    <Pressable
                      key={faq.id}
                      onPress={() => setExpandedFaqId(expanded ? null : faq.id)}
                      accessibilityRole="button"
                      accessibilityState={{ expanded }}
                      style={({ pressed }) => [
                        styles.faqItem,
                        expanded ? styles.faqItemExpanded : null,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <View style={styles.faqHeader}>
                        <Text style={styles.faqQuestion}>{faq.question}</Text>
                        {expanded ? (
                          <ChevronUp size={16} color={Colors.forestGreen} strokeWidth={2} />
                        ) : (
                          <ChevronDown size={16} color={Colors.textMuted} strokeWidth={2} />
                        )}
                      </View>
                      {expanded ? <Text style={styles.faqAnswer}>{faq.answer}</Text> : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* D. Troubleshooting */}
            <View
              style={[
                styles.sectionCard,
                styles.peachCard,
                isDesktop ? styles.gridColHalf : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIconBox, { backgroundColor: Colors.white }]}>
                  <Wrench size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.sectionTitle}>Troubleshooting</Text>
              </View>

              <View style={styles.listStack}>
                {TROUBLESHOOTING_ITEMS.map((item) => (
                  <View key={item.title} style={styles.guideItem}>
                    <View style={styles.troubleTitleRow}>
                      {item.title.includes('Camera') ? (
                        <CameraOff size={14} color={Colors.terracottaAccessible} strokeWidth={2} />
                      ) : null}
                      <Text style={styles.guideTitle}>{item.title}</Text>
                    </View>
                    <Text style={styles.guideBody}>{item.detail}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* E. Contact Support */}
          <View style={[styles.contactCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
            <View style={styles.contactIconBox}>
              <LifeBuoy size={22} color={Colors.forestGreen} strokeWidth={1.9} />
            </View>
            <View style={styles.contactCopy}>
              <Text style={styles.contactTitle}>Contact Support</Text>
              <Text style={styles.contactBody}>
                Direct support channels will be added before production release. Ticket submission
                and contact details are not yet active in this frontend-only build.
              </Text>
            </View>
            <View style={styles.statusPill}>
              <MessageSquareDashed size={14} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.statusPillText}>Pre-release</Text>
            </View>
          </View>
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    gap: Spacing.lg,
  },
  headerBar: {
    gap: Spacing.sm,
  },
  backPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  backPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    color: Colors.forestGreen,
  },
  titleBlock: {
    gap: 4,
  },
  pageTitleDesktop: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.deepGreen,
  },
  pageTitleMobile: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.deepGreen,
  },
  pageSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  desktopGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.lg,
    alignItems: 'flex-start',
  },
  mobileStack: {
    gap: Spacing.lg,
  },
  gridColHalf: {
    width: '48.5%',
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  sageCard: {
    backgroundColor: Colors.sageSoft,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  peachCard: {
    backgroundColor: '#FCF6F1',
    borderColor: 'rgba(159, 92, 61, 0.2)',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  sectionIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.deepCharcoal,
  },
  listStack: {
    gap: Spacing.md,
  },
  guideItem: {
    gap: 3,
  },
  troubleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  guideTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  guideBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  faqList: {
    gap: Spacing.sm,
  },
  faqItem: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: Spacing.xs + 2,
  },
  faqItemExpanded: {
    backgroundColor: Colors.lavenderSoft,
    borderColor: 'rgba(91, 81, 120, 0.22)',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  faqQuestion: {
    flex: 1,
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  faqAnswer: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  contactCard: {
    backgroundColor: Colors.warmSand,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.md,
  },
  contactIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactCopy: {
    flex: 1,
    minWidth: 220,
    gap: 3,
  },
  contactTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.deepGreen,
  },
  contactBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  statusPillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    color: Colors.forestGreen,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
