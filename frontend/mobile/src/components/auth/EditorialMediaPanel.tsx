import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import {
  ImageBackground,
  type ImageSourcePropType,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AarogyaWordmark } from '@/components/brand/AarogyaWordmark';
import { Colors, FontFamilies, Radii, Spacing, Typography } from '@/theme/tokens';

interface EditorialMediaPanelProps {
  imageSource: ImageSourcePropType;
  accessibilityLabel: string;
  title: string;
  description?: string;
  editorialTagline?: string;
  variant?: 'desktop' | 'mobile';
  topInset?: number;
  height?: number;
  onBackPress?: () => void;
}

export function EditorialMediaPanel({
  imageSource,
  accessibilityLabel,
  title,
  description,
  editorialTagline,
  variant = 'desktop',
  topInset = 0,
  height,
  onBackPress,
}: EditorialMediaPanelProps) {
  const isDesktop = variant === 'desktop';

  return (
    <View
      style={[
        styles.wrapper,
        isDesktop ? styles.desktopWrapper : [styles.mobileWrapper, { height }],
      ]}>
      <ImageBackground
        source={imageSource}
        resizeMode="cover"
        style={styles.imageBackground}
        imageStyle={styles.imageLayer}
        accessibilityLabel={accessibilityLabel}>
        <LinearGradient
          colors={[
            Colors.gradientTop,
            Colors.gradientMidLight,
            Colors.gradientMidWarm,
            Colors.gradientBottom,
          ]}
          locations={[0, 0.36, 0.64, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradientLayer]}
          pointerEvents="none"
        />

        <View
          style={[
            styles.overlayContent,
            isDesktop
              ? styles.desktopOverlayContent
              : [styles.mobileOverlayContent, { paddingTop: topInset }],
          ]}>
          <View style={styles.topRow}>
            {!isDesktop && onBackPress ? (
              <Pressable
                onPress={onBackPress}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Back to Login"
                style={({ pressed }) => [
                  styles.backButton,
                  pressed ? styles.backButtonPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <ArrowLeft size={18} color={Colors.white} strokeWidth={2.1} />
              </Pressable>
            ) : null}

            <AarogyaWordmark variant="light" size={isDesktop ? 'md' : 'sm'} />
          </View>

          <View style={isDesktop ? styles.desktopCaptionBlock : styles.mobileCaptionBlock}>
            {editorialTagline ? (
              <Text
                style={
                  isDesktop ? styles.desktopEditorialTagline : styles.mobileEditorialTagline
                }>
                {editorialTagline}
              </Text>
            ) : null}
            <Text style={isDesktop ? styles.desktopTitle : styles.mobileTitle}>{title}</Text>
            {description ? (
              <Text style={isDesktop ? styles.desktopDescription : styles.mobileDescription}>
                {description}
              </Text>
            ) : null}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: Colors.deepGreen,
  },
  desktopWrapper: {
    width: '44%',
    height: '100%',
  },
  mobileWrapper: {
    width: '100%',
  },
  imageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  imageLayer: {
    zIndex: 0,
    width: '100%',
    height: '100%',
  },
  gradientLayer: {
    zIndex: 1,
  },
  overlayContent: {
    flex: 1,
    zIndex: 2,
    justifyContent: 'space-between',
  },
  desktopOverlayContent: {
    padding: Spacing.xxxl,
  },
  mobileOverlayContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl + 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: Radii.input,
    backgroundColor: 'rgba(25, 55, 45, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(248, 247, 242, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    opacity: 0.72,
  },
  desktopCaptionBlock: {
    maxWidth: 440,
    gap: Spacing.sm,
  },
  mobileCaptionBlock: {
    maxWidth: 320,
    gap: Spacing.xs,
  },
  desktopTitle: {
    ...Typography.heroTitle,
    color: Colors.white,
  },
  desktopEditorialTagline: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.mutedGold,
    marginBottom: Spacing.xs,
  },
  mobileEditorialTagline: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.mutedGold,
  },
  desktopDescription: {
    ...Typography.body,
    color: 'rgba(248, 247, 242, 0.92)',
  },
  mobileTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.25,
    color: Colors.white,
  },
  mobileDescription: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 19,
    color: 'rgba(248, 247, 242, 0.88)',
  },
  webPointer: {
    cursor: 'pointer',
  },
});
