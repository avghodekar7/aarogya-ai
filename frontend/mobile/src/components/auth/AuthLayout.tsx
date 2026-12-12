import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  type ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EditorialMediaPanel } from '@/components/auth/EditorialMediaPanel';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { Colors, Spacing } from '@/theme/tokens';

interface AuthLayoutProps {
  imageSource: ImageSourcePropType;
  imageAccessibilityLabel: string;
  heroTitle: string;
  heroDescription: string;
  mobileHeroRatio?: number;
  mobileHeroMinHeight?: number;
  mobileHeroMaxHeight?: number;
  onMobileBackPress?: () => void;
  children: React.ReactNode;
}

export function AuthLayout({
  imageSource,
  imageAccessibilityLabel,
  heroTitle,
  heroDescription,
  mobileHeroRatio = 0.34,
  mobileHeroMinHeight = 220,
  mobileHeroMaxHeight = 310,
  onMobileBackPress,
  children,
}: AuthLayoutProps) {
  const { height, isReady, isDesktop, isTablet } = useResponsiveLayout();
  const insets = useSafeAreaInsets();

  if (!isReady) {
    return <View style={styles.hydrationShell} />;
  }

  if (isDesktop) {
    return (
      <View
        style={[
          styles.desktopRoot,
          Platform.OS === 'web' ? { height } : { minHeight: height },
        ]}>
        <StatusBar style="dark" />
        <EditorialMediaPanel
          variant="desktop"
          imageSource={imageSource}
          accessibilityLabel={imageAccessibilityLabel}
          title={heroTitle}
          description={heroDescription}
        />

        <View style={styles.desktopFormColumn}>
          <ScrollView
            style={styles.flexOne}
            contentContainerStyle={styles.desktopFormScrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={styles.desktopFormInner}>{children}</View>
          </ScrollView>
        </View>
      </View>
    );
  }

  const mobileHeroHeight = Math.min(
    Math.max(height * mobileHeroRatio, mobileHeroMinHeight),
    mobileHeroMaxHeight
  );

  return (
    <View style={styles.mobileRoot}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.flexOne}
          contentContainerStyle={[
            styles.mobileScrollContent,
            { paddingBottom: Math.max(insets.bottom, Spacing.xl) + Spacing.lg },
          ]}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}>
          <EditorialMediaPanel
            variant="mobile"
            imageSource={imageSource}
            accessibilityLabel={imageAccessibilityLabel}
            title={heroTitle}
            topInset={Math.max(insets.top, Spacing.base) + Spacing.sm}
            height={mobileHeroHeight}
            onBackPress={onMobileBackPress}
          />

          <View style={styles.mobileSheet}>
            <View style={[styles.mobileFormInner, isTablet ? styles.tabletFormInner : null]}>
              {children}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  hydrationShell: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  desktopRoot: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    backgroundColor: Colors.warmIvory,
    overflow: 'hidden',
  },
  desktopFormColumn: {
    width: '56%',
    height: '100%',
    backgroundColor: Colors.warmIvory,
  },
  desktopFormScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxxl,
    paddingVertical: Spacing.xxl,
  },
  desktopFormInner: {
    width: '100%',
    maxWidth: 440,
  },
  mobileRoot: {
    flex: 1,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    backgroundColor: Colors.warmIvory,
    overflow: 'hidden',
  },
  mobileScrollContent: {
    flexGrow: 1,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    backgroundColor: Colors.warmIvory,
  },
  mobileSheet: {
    flex: 1,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    backgroundColor: Colors.warmIvory,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    marginTop: -22,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl + 4,
  },
  mobileFormInner: {
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
  },
  tabletFormInner: {
    maxWidth: 480,
    alignSelf: 'center',
  },
});
