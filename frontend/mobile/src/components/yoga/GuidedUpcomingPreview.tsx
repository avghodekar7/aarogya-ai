import { Sparkles } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { YogaPoseMedia } from '@/components/yoga/YogaPoseMedia';

import {
  Colors,
  DashboardTypography,
  FontFamilies,
  Radii,
  Shadows,
  Spacing,
} from '@/theme/tokens';
import type { YogaPoseCatalogItem } from '@/types/yoga';

interface GuidedUpcomingPreviewProps {
  nextPose: YogaPoseCatalogItem | null;
}

export function GuidedUpcomingPreview({ nextPose }: GuidedUpcomingPreviewProps) {
  if (!nextPose) {
    return (
      <View
        style={[styles.finalCard, Shadows.subtle]}
        accessibilityLabel="Final pose in sequence notice">
        <View style={styles.finalIconBox}>
          <Sparkles size={18} color={Colors.forestGreen} strokeWidth={1.9} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>FINAL POSTURE</Text>
          <Text style={styles.title}>Closing your guided routine</Text>
          <Text style={styles.overview}>
            There are no upcoming postures after this one. When you are ready, select Complete
            Practice to finish this session.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, Shadows.subtle]} accessibilityLabel={`Up next: ${nextPose.englishName}`}>
      <View style={styles.thumbFrame}>
        <YogaPoseMedia
          image={nextPose.image}
          imagePosition={nextPose.imagePosition}
          accessibilityLabel={nextPose.accessibilityLabel}
          imageStyle={styles.thumbImage}
          compact
        />
      </View>

      <View style={styles.copy}>
        <Text style={styles.eyebrow}>UP NEXT IN SEQUENCE</Text>
        <View style={styles.nameRow}>
          <Text style={styles.title}>{nextPose.englishName}</Text>
          <Text style={styles.sanskrit}>· {nextPose.sanskritName}</Text>
        </View>
        <Text style={styles.overview} numberOfLines={2}>
          {nextPose.overview}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.creamSurface,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.base + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
  },
  finalCard: {
    width: '100%',
    borderRadius: Radii.hero,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.base + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
  },
  thumbFrame: {
    width: 82,
    height: 82,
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
  finalIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radii.input,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  eyebrow: {
    ...DashboardTypography.eyebrowCompact,
    color: Colors.forestGreen,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 6,
  },
  title: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 16.5,
    lineHeight: 22,
    color: Colors.textPrimary,
  },
  sanskrit: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.forestGreen,
  },
  overview: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
});
