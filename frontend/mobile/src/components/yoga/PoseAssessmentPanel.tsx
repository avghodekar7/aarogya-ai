import { Cpu, Eye, ScanLine, Sparkles } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { PoseAssessmentState, YogaPoseCatalogItem } from '@/types/yoga';

interface PoseAssessmentPanelProps {
  selectedPose: YogaPoseCatalogItem;
  assessment: PoseAssessmentState;
}

export function PoseAssessmentPanel({
  selectedPose,
  assessment,
}: PoseAssessmentPanelProps) {
  const isIntegrated = assessment.status !== 'ml_not_integrated';

  return (
    <View style={[styles.card, Shadows.subtle]} accessibilityLabel="AI pose assessment panel">
      <View style={styles.header}>
        <View style={styles.eyebrowPill}>
          <ScanLine size={13} color={Colors.forestGreen} strokeWidth={2} />
          <Text style={styles.eyebrowPillText}>
            {isIntegrated ? 'AI ASSESSMENT' : 'AI ASSESSMENT · NOT AVAILABLE YET'}
          </Text>
        </View>
        <Text style={styles.heading}>Alignment &amp; Pose Feedback</Text>
      </View>

      {!isIntegrated ? (
        <View style={styles.pendingBanner}>
          <Text style={styles.pendingBannerText}>
            AI posture assessment is not yet integrated. You can still select a pose and test your
            full-body camera framing while ML inference is pending.
          </Text>
        </View>
      ) : null}

      <View style={styles.rowsContainer}>
        <View style={styles.metricRow}>
          <View style={styles.metricIconBox}>
            <Eye size={16} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.metricCopy}>
            <Text style={styles.metricLabel}>Detected Pose</Text>
            <Text style={styles.metricValue}>
              {assessment.detectedPoseName ?? `Not detected yet (target: ${selectedPose.englishName})`}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricRow}>
          <View style={styles.metricIconBox}>
            <Cpu size={16} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.metricCopy}>
            <Text style={styles.metricLabel}>Body Landmark Visualisation</Text>
            <Text style={styles.metricValue}>
              {assessment.landmarksReady
                ? 'Active landmark overlay'
                : 'Skeleton overlay pending ML integration'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricRow}>
          <View style={styles.metricIconBox}>
            <ScanLine size={16} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.metricCopy}>
            <Text style={styles.metricLabel}>Alignment Assessment</Text>
            <Text style={styles.metricValue}>
              {assessment.alignmentStatus ?? 'Not yet available — requires pose classification model'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.metricRow}>
          <View style={styles.metricIconBox}>
            <Sparkles size={16} color={Colors.forestGreen} strokeWidth={1.9} />
          </View>
          <View style={styles.metricCopy}>
            <Text style={styles.metricLabel}>Corrective Feedback</Text>
            {assessment.correctiveFeedback.length > 0 ? (
              <View style={styles.feedbackList}>
                {assessment.correctiveFeedback.map((cue) => (
                  <Text key={cue} style={styles.metricValue}>
                    • {cue}
                  </Text>
                ))}
              </View>
            ) : (
              <Text style={styles.metricValue}>
                Awaiting ML feedback engine. Check alignment cues on the Pose Details page in the
                meantime.
              </Text>
            )}
          </View>
        </View>

        {assessment.confidenceScore !== null ? (
          <>
            <View style={styles.divider} />
            <View style={styles.metricRow}>
              <View style={styles.metricCopy}>
                <Text style={styles.metricLabel}>Model Confidence</Text>
                <Text style={styles.metricValue}>
                  {`${Math.round(assessment.confidenceScore * 100)}%`}
                </Text>
              </View>
            </View>
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg + 2,
    gap: Spacing.base,
  },
  header: {
    gap: Spacing.sm,
  },
  eyebrowPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: Colors.goldSoft,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  eyebrowPillText: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  heading: {
    ...DashboardTypography.sectionHeadingMobile,
    color: Colors.textPrimary,
  },
  pendingBanner: {
    borderRadius: Radii.input,
    backgroundColor: Colors.sageSoft,
    borderWidth: 1,
    borderColor: Colors.infoBorder,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
  },
  pendingBannerText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.forestGreen,
  },
  rowsContainer: {
    gap: Spacing.md,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  metricIconBox: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm + 2,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  metricCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  metricLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  metricValue: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textPrimary,
  },
  feedbackList: {
    gap: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.dividerHairline,
  },
});
