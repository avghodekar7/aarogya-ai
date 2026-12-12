import { LinearGradient } from 'expo-linear-gradient';
import { Leaf, Plus, Sparkles, Utensils } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextStyle,
  View,
} from 'react-native';

import { DashboardNoticeBar } from '@/components/dashboard/DashboardNoticeBar';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { NutritionFoodPhotoAnalyzer } from '@/components/wellness/NutritionFoodPhotoAnalyzer';
import { WellnessBackHeader } from '@/components/wellness/WellnessBackHeader';
import { useWellnessSession } from '@/context/WellnessSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { submitNutritionMealNote } from '@/services/wellnessService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { MealSlot, NutritionMealNote } from '@/types/wellness';

const NOURISHMENT_IMAGE = require('@/assets/images/wellness-nutrition-thali.jpg');

const MEAL_SLOTS: readonly { id: MealSlot; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snack', label: 'Snack' },
];

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function WellnessNutritionScreen() {
  const {
    nutritionNotes,
    addNutritionNote,
    selectedFoodPhoto,
    setSelectedFoodPhoto,
  } = useWellnessSession();

  const {
    notice,
    setNotice,
    clearNotice,
    handleSelectNavItem,
    handleNotificationsPress,
    handleAvatarPress,
    navigateToRoute,
    navigateToLoginPreview,
  } = useDashboardNavigation('wellness');

  const [selectedSlot, setSelectedSlot] = useState<MealSlot>('breakfast');
  const [mealNote, setMealNote] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleAddMealNote = async () => {
    const trimmed = mealNote.trim();
    if (!trimmed) {
      setErrorText('Enter a brief meal note before adding.');
      return;
    }

    const timeLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newNote: NutritionMealNote = {
      id: `nut-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      mealSlot: selectedSlot,
      note: trimmed,
      recordedAtLabel: timeLabel,
      source: 'manual_session',
    };

    addNutritionNote(newNote);
    setMealNote('');
    setErrorText(null);

    const result = await submitNutritionMealNote({ mealSlot: selectedSlot, note: trimmed });
    setNotice({
      key: 'nutrition_session_note',
      variant: result.status === 'error' ? 'error' : 'info',
      message: result.message,
    });
  };

  return (
    <DashboardShell
      activeNavKey="wellness"
      onSelectNavItem={handleSelectNavItem}
      onNotificationsPress={handleNotificationsPress}
      onAvatarPress={handleAvatarPress}>
      {({ isDesktop }) => (
        <View style={styles.stageContainer}>
          <WellnessBackHeader
            title="Nutrition"
            accentColor={Colors.terracottaAccessible}
            isDesktop={isDesktop}
            onBackToWellness={() => navigateToRoute('/wellness')}
          />

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <NutritionFoodPhotoAnalyzer
            selectedPhoto={selectedFoodPhoto}
            onSelectPhoto={setSelectedFoodPhoto}
          />

          {/* Peach + Food Photography Daily Nutrition Overview */}
          <View
            style={[
              styles.overviewBanner,
              isDesktop ? styles.overviewBannerDesktop : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.overviewCopy}>
              <View style={styles.overviewHeader}>
                <View style={styles.peachIconBox}>
                  <Utensils size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                </View>
                <View style={styles.overviewHeaderCopy}>
                  <Text style={styles.cardTitle}>Daily Nutrition Overview</Text>
                  <Text style={styles.integrationLabel}>
                    Awaiting Aakanksha’s nutrition & diet integration
                  </Text>
                </View>
              </View>
              <Text style={styles.overviewBody}>
                Calorie targets and macros will populate once Aakanksha’s diet backend connects.
              </Text>
            </View>

            <ImageBackground
              source={NOURISHMENT_IMAGE}
              resizeMode="cover"
              style={isDesktop ? styles.foodPhotoDesktop : styles.foodPhotoMobile}
              imageStyle={styles.foodPhotoInner}
              accessibilityLabel="Wholesome Indian vegetarian thali with roti, rice, dal, vegetables, cucumber, and water">
              <LinearGradient
                colors={['rgba(25, 55, 45, 0.05)', 'rgba(25, 55, 45, 0.56)']}
                style={styles.foodPhotoOverlay}>
                <Text style={styles.foodPhotoCaption}>Natural nourishment</Text>
              </LinearGradient>
            </ImageBackground>
          </View>

          <View style={isDesktop ? styles.desktopColumns : styles.mobileStack}>
            {/* Left: Warm Alabaster / Peach-accented Meal Logging */}
            <View
              style={[
                styles.loggingCard,
                isDesktop ? styles.colPrimary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <Text style={styles.cardTitle}>Meal Information & Food Logging</Text>
              <Text style={styles.cardSubtitle}>Session meal notes</Text>

              <View style={styles.slotsRow}>
                {MEAL_SLOTS.map((slot) => {
                  const active = selectedSlot === slot.id;
                  return (
                    <Pressable
                      key={slot.id}
                      onPress={() => setSelectedSlot(slot.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      style={({ pressed }) => [
                        styles.slotChip,
                        active ? styles.slotChipActive : null,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <Text style={[styles.slotChipText, active ? styles.slotChipTextActive : null]}>
                        {slot.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.inputRow}>
                <TextInput
                  value={mealNote}
                  onChangeText={(val) => {
                    setMealNote(val);
                    if (errorText) setErrorText(null);
                  }}
                  placeholder={`Note your ${MEAL_SLOTS.find((s) => s.id === selectedSlot)?.label.toLowerCase()} (session only)`}
                  placeholderTextColor={Colors.textMuted}
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
                <Pressable
                  onPress={handleAddMealNote}
                  accessibilityRole="button"
                  accessibilityLabel="Add session meal note"
                  style={({ pressed }) => [
                    styles.addButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Plus size={15} color={Colors.white} strokeWidth={2.2} />
                  <Text style={styles.addButtonLabel}>Note</Text>
                </Pressable>
              </View>

              {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

              {nutritionNotes.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyTitle}>No meals logged yet</Text>
                  <Text style={styles.emptyBody}>
                    Your meal history and nutritional breakdown will appear here once connected to
                    the backend nutrition service.
                  </Text>
                </View>
              ) : (
                <View style={styles.notesList}>
                  {nutritionNotes.map((item) => (
                    <View key={item.id} style={styles.noteRow}>
                      <View style={styles.noteCopy}>
                        <Text style={styles.noteSlot}>
                          {MEAL_SLOTS.find((s) => s.id === item.mealSlot)?.label}
                        </Text>
                        <Text style={styles.noteText}>{item.note}</Text>
                      </View>
                      <Text style={styles.noteTime}>{item.recordedAtLabel}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>

            {/* Right: Sage Soft & Peach Soft Guidance */}
            <View style={[isDesktop ? styles.colSecondary : null, styles.guidanceStack]}>
              <View style={[styles.sageCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
                <View style={styles.guidanceHeader}>
                  <Leaf size={16} color={Colors.forestGreen} strokeWidth={1.9} />
                  <Text style={styles.cardTitle}>Nutrition Guidance</Text>
                </View>
                <Text style={styles.guidanceBody}>
                  Seasonal eating principles and hydration-aligned meal guidance will load here once
                  connected to the nutrition knowledge backend.
                </Text>
              </View>

              <View style={[styles.peachCard, Platform.OS === 'web' ? Shadows.subtle : null]}>
                <View style={styles.guidanceHeader}>
                  <Sparkles size={16} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                  <Text style={styles.cardTitle}>Personalised Nutrition Content</Text>
                </View>
                <Text style={styles.guidanceBody}>
                  Personalised meal suggestions tailored to your wellness goals and practice rhythm
                  are awaiting backend integration.
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </DashboardShell>
  );
}

const styles = StyleSheet.create({
  stageContainer: {
    width: '100%',
    gap: Spacing.lg + 2,
  },
  overviewBanner: {
    backgroundColor: Colors.peachSoft,
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: 'rgba(159, 92, 61, 0.22)',
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  overviewBannerDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overviewCopy: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.sm,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  peachIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewHeaderCopy: {
    flex: 1,
    gap: 2,
  },
  integrationLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.terracottaAccessible,
  },
  overviewQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.forestGreen,
  },
  overviewBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  foodPhotoDesktop: {
    width: 260,
    height: 176,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  foodPhotoMobile: {
    width: '100%',
    height: 160,
    borderRadius: Radii.card,
    overflow: 'hidden',
  },
  foodPhotoInner: {
    borderRadius: Radii.card,
  },
  foodPhotoOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: Spacing.md,
  },
  foodPhotoCaption: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.white,
  },
  desktopColumns: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.xl,
  },
  mobileStack: {
    gap: Spacing.lg,
  },
  colPrimary: {
    flex: 56,
    minWidth: 0,
  },
  colSecondary: {
    flex: 44,
    minWidth: 0,
  },
  guidanceStack: {
    gap: Spacing.lg,
  },
  loggingCard: {
    backgroundColor: '#FCF6F1',
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(159, 92, 61, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  sageCard: {
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
    padding: Spacing.xl,
    gap: Spacing.sm + 2,
  },
  peachCard: {
    backgroundColor: '#FCF6F1',
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(159, 92, 61, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.sm + 2,
  },
  cardTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 23,
    color: Colors.deepCharcoal,
  },
  cardSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  slotsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  slotChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmAlabaster,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  slotChipActive: {
    backgroundColor: Colors.terracottaAccessible,
    borderColor: Colors.terracottaAccessible,
  },
  slotChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.deepCharcoal,
  },
  slotChipTextActive: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  flexInput: {
    flex: 1,
    minWidth: 0,
  },
  textInput: {
    backgroundColor: Colors.surfaceInput,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 3,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.forestGreen,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 4,
  },
  addButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.white,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  emptyBox: {
    backgroundColor: Colors.warmAlabaster,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.md,
    gap: 4,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  emptyBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  notesList: {
    gap: Spacing.xs + 2,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
    backgroundColor: Colors.creamSurface,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
  },
  noteCopy: {
    flex: 1,
    gap: 2,
  },
  noteSlot: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.terracottaAccessible,
  },
  noteText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  noteTime: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.textMuted,
  },
  guidanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guidanceBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
