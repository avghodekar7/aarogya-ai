import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { YogaExperienceLevels } from '@/components/yoga/YogaExperienceLevels';
import { YogaFeaturedPoses } from '@/components/yoga/YogaFeaturedPoses';
import { YogaHeroSection } from '@/components/yoga/YogaHeroSection';
import { YogaPoseCoachCard } from '@/components/yoga/YogaPoseCoachCard';
import { YogaStylesSection } from '@/components/yoga/YogaStylesSection';
import { FEATURED_YOGA_POSES, YOGA_STYLES } from '@/data/yogaCatalog';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { Spacing } from '@/theme/tokens';
import type {
  YogaExperienceLevel,
  YogaPoseCatalogItem,
  YogaStyleItem,
  YogaStyleKey,
} from '@/types/yoga';

export function YogaHomeScreen() {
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
    navigateToLoginPreview,
  } = useDashboardNavigation('yoga');

  const [selectedStyle, setSelectedStyle] = useState<YogaStyleKey | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<YogaExperienceLevel | null>(null);

  const filteredPoses = useMemo(() => {
    return FEATURED_YOGA_POSES.filter((pose) => {
      if (selectedStyle && pose.styleKey !== selectedStyle) return false;
      if (selectedLevel && pose.level !== selectedLevel) return false;
      return true;
    });
  }, [selectedStyle, selectedLevel]);

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    if (selectedStyle) {
      const styleObj = YOGA_STYLES.find((s) => s.key === selectedStyle);
      if (styleObj) parts.push(styleObj.title);
    }
    if (selectedLevel) {
      parts.push(selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1));
    }
    if (parts.length === 0) {
      return `Showing all ${FEATURED_YOGA_POSES.length} foundational poses`;
    }
    return `Filtered by ${parts.join(' · ')} (${filteredPoses.length})`;
  }, [selectedStyle, selectedLevel, filteredPoses.length]);

  const handleBrowsePractices = () => {
    navigateToRoute('/yoga-library', 'push');
  };

  const handlePoseCoachPress = () => {
    navigateToPoseCorrection();
  };

  const handleSelectStyle = (item: YogaStyleItem) => {
    const isDeselecting = selectedStyle === item.key;
    setSelectedStyle(isDeselecting ? null : item.key);
    clearNotice();
  };

  const handleSelectLevel = (level: YogaExperienceLevel) => {
    const isDeselecting = selectedLevel === level;
    setSelectedLevel(isDeselecting ? null : level);
    clearNotice();
  };

  const handleSelectPose = (pose: YogaPoseCatalogItem) => {
    navigateToPoseDetails(pose.id);
  };

  const handleClearFilters = () => {
    setSelectedStyle(null);
    setSelectedLevel(null);
    clearNotice();
  };

  return (
    <DashboardShell
      activeNavKey="yoga"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={[styles.container, !isDesktop ? styles.containerMobile : null]}>
          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <YogaHeroSection
            onExploreStylesPress={handleBrowsePractices}
            onPoseGuidePress={handlePoseCoachPress}
          />

          <YogaPoseCoachCard onPreviewPress={handlePoseCoachPress} />

          <YogaStylesSection
            selectedStyle={selectedStyle}
            onSelectStyle={handleSelectStyle}
          />

          <YogaExperienceLevels
            selectedLevel={selectedLevel}
            onSelectLevel={handleSelectLevel}
          />

          <YogaFeaturedPoses
            poses={filteredPoses}
            hasActiveFilters={Boolean(selectedStyle || selectedLevel)}
            filterSummary={filterSummary}
            onClearFilters={handleClearFilters}
            onSelectPose={handleSelectPose}
            onExploreLibraryPress={handleBrowsePractices}
          />
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: Spacing.xxl,
  },
  containerMobile: {
    gap: Spacing.xl,
  },
});
