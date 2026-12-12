import { LinearGradient } from 'expo-linear-gradient';
import { Droplets, Plus, Target } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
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
import { SegmentedUnitToggle, type UnitOption } from '@/components/onboarding/SegmentedUnitToggle';
import { WellnessBackHeader } from '@/components/wellness/WellnessBackHeader';
import { useWellnessSession } from '@/context/WellnessSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { submitHydrationLog } from '@/services/wellnessService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { HydrationLogEntry, HydrationUnit } from '@/types/wellness';
import { sanitizeIntegerInput } from '@/utils/onboardingValidation';

const UNIT_OPTIONS: readonly UnitOption<HydrationUnit>[] = [
  { value: 'ml', label: 'ml' },
  { value: 'glasses', label: 'glasses (250 ml)' },
];

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function WellnessHydrationScreen() {
  const {
    hydrationEntries,
    addHydrationEntry,
    hydrationTargetMl,
    setHydrationTargetMl,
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

  const [unit, setUnit] = useState<HydrationUnit>('ml');
  const [amountInput, setAmountInput] = useState('');
  const [targetInput, setTargetInput] = useState('');
  const [showTargetEditor, setShowTargetEditor] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const sessionTotalMl = useMemo(
    () => hydrationEntries.reduce((sum, item) => sum + item.amountMl, 0),
    [hydrationEntries]
  );

  const addEntry = async (displayAmount: number, entryUnit: HydrationUnit) => {
    const amountMl = entryUnit === 'glasses' ? displayAmount * 250 : displayAmount;
    const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newEntry: HydrationLogEntry = {
      id: `hyd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      amountMl,
      displayAmount,
      unit: entryUnit,
      recordedAtLabel: timeLabel,
      source: 'manual_session',
    };

    addHydrationEntry(newEntry);
    setErrorText(null);
    const result = await submitHydrationLog({ amountMl });
    setNotice({
      key: 'hydration_session_log',
      variant: result.status === 'error' ? 'error' : 'info',
      message: result.message,
    });
  };

  const handleLogSubmit = async () => {
    const parsed = Number(amountInput.trim());
    if (!amountInput.trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setErrorText('Enter a valid water amount greater than 0.');
      return;
    }
    if (unit === 'ml' && parsed > 3000) {
      setErrorText('Enter 3000 ml or less per single entry.');
      return;
    }
    if (unit === 'glasses' && parsed > 12) {
      setErrorText('Enter 12 glasses or less per single entry.');
      return;
    }

    setAmountInput('');
    await addEntry(parsed, unit);
  };

  const handleSaveTarget = () => {
    const parsed = Number(targetInput.trim());
    if (!targetInput.trim() || !Number.isFinite(parsed) || parsed < 500 || parsed > 6000) {
      setErrorText('Enter a daily target between 500 ml and 6000 ml.');
      return;
    }
    setHydrationTargetMl(parsed);
    setShowTargetEditor(false);
    setErrorText(null);
    setNotice({
      key: 'hydration_target_session',
      variant: 'info',
      message: `Daily hydration target set to ${parsed} ml for this session only. Permanent saving requires backend integration.`,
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
            title="Hydration Tracker"
            accentColor={Colors.aquaAccessible}
            isDesktop={isDesktop}
            onBackToWellness={() => navigateToRoute('/wellness')}
          />

          {/* Aqua-to-Peach Hero Banner with Water Ripple Visual */}
          <LinearGradient
            colors={[Colors.aquaSoft, '#F2F8F9', Colors.peachSoft]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.heroBanner,
              isDesktop ? styles.heroBannerDesktop : null,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.rippleVisual}>
              <View style={styles.rippleOuter}>
                <View style={styles.rippleMid}>
                  <View style={styles.rippleCore}>
                    <Droplets size={26} color={Colors.aquaAccessible} strokeWidth={1.9} />
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.heroStatsCol}>
              <Text style={styles.heroQuote}>Steady hydration, quiet clarity.</Text>
              <View style={styles.summaryBand}>
                <View style={styles.summaryTile}>
                  <Text style={styles.summaryLabel}>Session intake</Text>
                  <Text style={styles.summaryValue}>
                    {hydrationEntries.length > 0 ? `${sessionTotalMl} ml` : 'Not recorded'}
                  </Text>
                </View>

                <View style={styles.summaryDivider} />

                <View style={styles.summaryTile}>
                  <Text style={styles.summaryLabel}>Daily target</Text>
                  <Text style={styles.summaryValue}>
                    {hydrationTargetMl !== null ? `${hydrationTargetMl} ml` : 'Not configured'}
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopColumns : styles.mobileStack}>
            {/* Left: Warm Peach-tinted Water Intake Logger */}
            <View
              style={[
                styles.loggerCard,
                isDesktop ? styles.colPrimary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.cardHeader}>
                <View style={styles.peachIconBox}>
                  <Droplets size={18} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                </View>
                <View style={styles.cardHeaderCopy}>
                  <Text style={styles.cardTitle}>Log Water Intake</Text>
                  <Text style={styles.cardSubtitle}>Session-only logs</Text>
                </View>
              </View>

              <View style={styles.unitRow}>
                <Text style={styles.fieldLabel}>Measurement unit</Text>
                <SegmentedUnitToggle
                  options={UNIT_OPTIONS}
                  selectedValue={unit}
                  onSelect={(next) => {
                    setUnit(next);
                    setErrorText(null);
                  }}
                  accessibilityLabel="Hydration unit"
                />
              </View>

              <View style={styles.inputRow}>
                <TextInput
                  value={amountInput}
                  onChangeText={(val) => {
                    setAmountInput(sanitizeIntegerInput(val));
                    if (errorText) setErrorText(null);
                  }}
                  placeholder={
                    unit === 'ml' ? 'Amount in ml (e.g. 300)' : 'Number of glasses (e.g. 1)'
                  }
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="number-pad"
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
                <Pressable
                  onPress={handleLogSubmit}
                  accessibilityRole="button"
                  accessibilityLabel="Log water intake"
                  style={({ pressed }) => [
                    styles.accentButton,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Plus size={15} color={Colors.white} strokeWidth={2.2} />
                  <Text style={styles.accentButtonLabel}>Log</Text>
                </Pressable>
              </View>

              {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

              <View style={styles.quickRow}>
                <Pressable
                  onPress={() => addEntry(250, 'ml')}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.quickChip,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.quickChipLabel}>+ 250 ml</Text>
                </Pressable>
                <Pressable
                  onPress={() => addEntry(500, 'ml')}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.quickChip,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.quickChipLabel}>+ 500 ml</Text>
                </Pressable>
              </View>

              <View style={styles.targetSection}>
                <View style={styles.targetHeader}>
                  <Text style={styles.fieldLabel}>Personal daily target</Text>
                  <Pressable
                    onPress={() => setShowTargetEditor((cur) => !cur)}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.targetToggle,
                      pressed ? styles.pressed : null,
                      Platform.OS === 'web' ? (styles.webPointer as object) : null,
                    ]}>
                    <Target size={14} color={Colors.terracottaAccessible} strokeWidth={1.9} />
                    <Text style={styles.targetToggleLabel}>
                      {hydrationTargetMl ? 'Edit Target' : 'Configure Target'}
                    </Text>
                  </Pressable>
                </View>

                {showTargetEditor ? (
                  <View style={styles.targetEditor}>
                    <TextInput
                      value={targetInput}
                      onChangeText={(val) => setTargetInput(sanitizeIntegerInput(val))}
                      placeholder="Target in ml (e.g. 2200)"
                      placeholderTextColor={Colors.textMuted}
                      keyboardType="number-pad"
                      style={[
                        styles.textInput,
                        styles.flexInput,
                        Platform.OS === 'web' ? webInputReset : null,
                      ]}
                    />
                    <Pressable
                      onPress={handleSaveTarget}
                      accessibilityRole="button"
                      style={({ pressed }) => [
                        styles.accentButton,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <Text style={styles.accentButtonLabel}>Apply</Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </View>

            {/* Right: Soft Aqua Hydration History Panel */}
            <View
              style={[
                styles.historyCard,
                isDesktop ? styles.colSecondary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.historyHeader}>
                <Text style={styles.cardTitle}>Hydration History</Text>
                {hydrationEntries.length > 0 ? (
                  <Text style={styles.sessionTag}>Session only · Not persisted</Text>
                ) : null}
              </View>

              {hydrationEntries.length === 0 ? (
                <View style={styles.emptyBox}>
                  <View style={styles.emptyDropBadge}>
                    <Droplets size={20} color={Colors.aquaAccessible} strokeWidth={1.8} />
                  </View>
                  <Text style={styles.emptyTitle}>No hydration records yet</Text>
                  <Text style={styles.emptyBody}>
                    Log water above for this session. Synced history will appear once backend
                    tracking connects.
                  </Text>
                </View>
              ) : (
                <View style={styles.historyList}>
                  {hydrationEntries.map((entry) => (
                    <View key={entry.id} style={styles.historyRow}>
                      <Text style={styles.historyAmount}>
                        {entry.unit === 'glasses'
                          ? `${entry.displayAmount} glass (${entry.amountMl} ml)`
                          : `${entry.amountMl} ml`}
                      </Text>
                      <Text style={styles.historyTime}>{entry.recordedAtLabel}</Text>
                    </View>
                  ))}
                </View>
              )}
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
  heroBanner: {
    borderRadius: Radii.hero,
    borderWidth: 1,
    borderColor: 'rgba(36, 100, 115, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.lg,
    alignItems: 'center',
  },
  heroBannerDesktop: {
    flexDirection: 'row',
  },
  rippleVisual: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleOuter: {
    width: 108,
    height: 108,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(124, 179, 191, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleMid: {
    width: 82,
    height: 82,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(124, 179, 191, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleCore: {
    width: 56,
    height: 56,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroStatsCol: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    gap: Spacing.md,
  },
  heroQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
    color: Colors.aquaAccessible,
  },
  summaryBand: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(36, 100, 115, 0.16)',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  summaryTile: {
    flex: 1,
    gap: 3,
  },
  summaryDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(36, 100, 115, 0.18)',
  },
  summaryLabel: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.aquaAccessible,
  },
  summaryValue: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.deepCharcoal,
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
    flex: 52,
    minWidth: 0,
  },
  colSecondary: {
    flex: 48,
    minWidth: 0,
  },
  loggerCard: {
    backgroundColor: '#FCF6F1',
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(196, 125, 90, 0.24)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  historyCard: {
    backgroundColor: Colors.aquaSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(36, 100, 115, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  peachIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderCopy: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18.5,
    lineHeight: 24,
    color: Colors.deepCharcoal,
  },
  cardSubtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textSecondary,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  fieldLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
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
    backgroundColor: Colors.white,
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
  accentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.terracottaAccessible,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.sm + 4,
  },
  accentButtonLabel: {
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
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  quickChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.aquaSoft,
    borderWidth: 1,
    borderColor: 'rgba(36, 100, 115, 0.22)',
  },
  quickChipLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.aquaAccessible,
  },
  targetSection: {
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.dividerHairline,
    gap: Spacing.sm,
  },
  targetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  targetToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  targetToggleLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.terracottaAccessible,
  },
  targetEditor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  sessionTag: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: Colors.aquaAccessible,
  },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(36, 100, 115, 0.14)',
    padding: Spacing.lg,
    gap: Spacing.xs + 3,
  },
  emptyDropBadge: {
    width: 40,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.aquaSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepCharcoal,
  },
  emptyBody: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  historyList: {
    gap: Spacing.xs + 2,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
  },
  historyAmount: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  historyTime: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textMuted,
  },
  pressed: {
    opacity: 0.82,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
