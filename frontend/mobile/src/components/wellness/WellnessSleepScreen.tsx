import { LinearGradient } from 'expo-linear-gradient';
import { Info, Moon, Plus } from 'lucide-react-native';
import React, { useState } from 'react';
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
import { WellnessBackHeader } from '@/components/wellness/WellnessBackHeader';
import { useWellnessSession } from '@/context/WellnessSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { submitSleepLog } from '@/services/wellnessService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { SleepLogEntry, SleepQualityRating } from '@/types/wellness';
import { sanitizeIntegerInput } from '@/utils/onboardingValidation';

const QUALITY_OPTIONS: readonly { id: SleepQualityRating; label: string }[] = [
  { id: 'restorative', label: 'Restorative' },
  { id: 'good', label: 'Good' },
  { id: 'light', label: 'Light' },
  { id: 'restless', label: 'Restless' },
];

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function WellnessSleepScreen() {
  const { sleepEntries, addSleepEntry } = useWellnessSession();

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

  const [hoursInput, setHoursInput] = useState('');
  const [minutesInput, setMinutesInput] = useState('');
  const [bedtimeInput, setBedtimeInput] = useState('');
  const [wakeTimeInput, setWakeTimeInput] = useState('');
  const [quality, setQuality] = useState<SleepQualityRating | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleRecordSleep = async () => {
    const hrs = Number(hoursInput.trim() || '0');
    const mins = Number(minutesInput.trim() || '0');

    if (
      (!hoursInput.trim() && !minutesInput.trim()) ||
      !Number.isFinite(hrs) ||
      !Number.isFinite(mins) ||
      hrs > 24 ||
      mins > 59 ||
      hrs * 60 + mins <= 0
    ) {
      setErrorText('Enter a valid sleep duration (up to 24 hours, 0–59 minutes).');
      return;
    }

    const todayLabel = new Date().toLocaleDateString([], {
      month: 'short',
      day: 'numeric',
    });

    const newEntry: SleepLogEntry = {
      id: `slp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      durationHours: hrs,
      durationMinutes: mins,
      bedtime: bedtimeInput.trim() || undefined,
      wakeTime: wakeTimeInput.trim() || undefined,
      quality: quality ?? undefined,
      note: noteInput.trim() || undefined,
      recordedDateLabel: todayLabel,
      trackingSource: 'manual_entry',
    };

    addSleepEntry(newEntry);
    setHoursInput('');
    setMinutesInput('');
    setBedtimeInput('');
    setWakeTimeInput('');
    setQuality(null);
    setNoteInput('');
    setErrorText(null);

    const result = await submitSleepLog({ durationHours: hrs, durationMinutes: mins });
    setNotice({
      key: 'sleep_session_log',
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
            title="Sleep Tracker"
            accentColor={Colors.lavenderAccessible}
            isDesktop={isDesktop}
            onBackToWellness={() => navigateToRoute('/wellness')}
          />

          {/* Peaceful Evening Hero Band */}
          <LinearGradient
            colors={[Colors.deepGreen, '#2E3A47', '#4B4263']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.eveningBanner,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.eveningIconGlow}>
              <Moon size={24} color={Colors.white} strokeWidth={1.8} />
            </View>
            <View style={styles.eveningCopy}>
              <Text style={styles.eveningQuote}>Quiet the evening, honour deep rest.</Text>
              <View style={styles.distinctionRow}>
                <Info size={14} color={Colors.apricotPeach} strokeWidth={2} />
                <Text style={styles.distinctionText}>
                  Manual entry only · Automatic sleep monitoring and wearable stages are not
                  connected.
                </Text>
              </View>
            </View>
          </LinearGradient>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopColumns : styles.mobileStack}>
            {/* Left: Lavender Wash Sleep Logger */}
            <View
              style={[
                styles.loggerCard,
                isDesktop ? styles.colPrimary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.cardHeader}>
                <View style={styles.lavenderIconBox}>
                  <Moon size={18} color={Colors.lavenderAccessible} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Record Sleep Session</Text>
              </View>

              <Text style={styles.fieldLabel}>Sleep duration</Text>
              <View style={styles.twoColRow}>
                <TextInput
                  value={hoursInput}
                  onChangeText={(val) => {
                    setHoursInput(sanitizeIntegerInput(val));
                    if (errorText) setErrorText(null);
                  }}
                  placeholder="Hours (e.g. 7)"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="number-pad"
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
                <TextInput
                  value={minutesInput}
                  onChangeText={(val) => {
                    setMinutesInput(sanitizeIntegerInput(val));
                    if (errorText) setErrorText(null);
                  }}
                  placeholder="Minutes (e.g. 30)"
                  placeholderTextColor={Colors.textMuted}
                  keyboardType="number-pad"
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
              </View>

              <Text style={styles.fieldLabel}>Sleep & wake times (optional)</Text>
              <View style={styles.twoColRow}>
                <TextInput
                  value={bedtimeInput}
                  onChangeText={setBedtimeInput}
                  placeholder="Bedtime (10:30 PM)"
                  placeholderTextColor={Colors.textMuted}
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
                <TextInput
                  value={wakeTimeInput}
                  onChangeText={setWakeTimeInput}
                  placeholder="Wake (6:00 AM)"
                  placeholderTextColor={Colors.textMuted}
                  style={[
                    styles.textInput,
                    styles.flexInput,
                    Platform.OS === 'web' ? webInputReset : null,
                  ]}
                />
              </View>

              <Text style={styles.fieldLabel}>Subjective sleep quality (optional)</Text>
              <View style={styles.chipsRow}>
                {QUALITY_OPTIONS.map((opt) => {
                  const selected = quality === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => setQuality((cur) => (cur === opt.id ? null : opt.id))}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      style={({ pressed }) => [
                        styles.qualityChip,
                        selected ? styles.qualityChipSelected : null,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <Text
                        style={[
                          styles.qualityChipText,
                          selected ? styles.qualityChipTextSelected : null,
                        ]}>
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <TextInput
                value={noteInput}
                onChangeText={setNoteInput}
                placeholder="Optional rest notes"
                placeholderTextColor={Colors.textMuted}
                style={[styles.textInput, Platform.OS === 'web' ? webInputReset : null]}
              />

              {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

              <Pressable
                onPress={handleRecordSleep}
                accessibilityRole="button"
                accessibilityLabel="Record manual sleep entry"
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Plus size={15} color={Colors.white} strokeWidth={2.2} />
                <Text style={styles.primaryButtonLabel}>Record Sleep Entry</Text>
              </Pressable>
            </View>

            {/* Right: Dusty Rose Wash Sleep History Panel */}
            <View
              style={[
                styles.historyCard,
                isDesktop ? styles.colSecondary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.historyHeader}>
                <Text style={styles.cardTitle}>Sleep History</Text>
                {sleepEntries.length > 0 ? (
                  <Text style={styles.sessionTag}>Manual entry · Session only</Text>
                ) : null}
              </View>

              {sleepEntries.length === 0 ? (
                <View style={styles.emptyBox}>
                  <View style={styles.emptyMoonBadge}>
                    <Moon size={20} color={Colors.roseAccessible} strokeWidth={1.8} />
                  </View>
                  <Text style={styles.emptyTitle}>No sleep history recorded yet</Text>
                  <Text style={styles.emptyBody}>
                    Manual sleep entries for this session appear here until backend sync connects.
                  </Text>
                </View>
              ) : (
                <View style={styles.historyList}>
                  {sleepEntries.map((item) => (
                    <View key={item.id} style={styles.historyRow}>
                      <View style={styles.historyCopy}>
                        <Text style={styles.historyPrimary}>
                          {item.durationHours}h {item.durationMinutes}m
                          {item.quality
                            ? ` · ${QUALITY_OPTIONS.find((q) => q.id === item.quality)?.label}`
                            : ''}
                        </Text>
                        {item.bedtime || item.wakeTime ? (
                          <Text style={styles.historyMeta}>
                            {[item.bedtime, item.wakeTime].filter(Boolean).join(' → ')}
                          </Text>
                        ) : null}
                        {item.note ? <Text style={styles.historyMeta}>{item.note}</Text> : null}
                      </View>
                      <Text style={styles.historyDate}>{item.recordedDateLabel}</Text>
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
  eveningBanner: {
    borderRadius: Radii.hero,
    padding: Spacing.xl,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.md + 2,
  },
  eveningIconGlow: {
    width: 56,
    height: 56,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eveningCopy: {
    flex: 1,
    minWidth: 220,
    gap: 6,
  },
  eveningQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
    color: Colors.white,
  },
  distinctionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  distinctionText: {
    flex: 1,
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 13,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.88)',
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
    flex: 54,
    minWidth: 0,
  },
  colSecondary: {
    flex: 46,
    minWidth: 0,
  },
  loggerCard: {
    backgroundColor: Colors.lavenderSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  historyCard: {
    backgroundColor: Colors.roseSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(140, 86, 91, 0.2)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  lavenderIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18.5,
    lineHeight: 24,
    color: Colors.deepGreen,
  },
  fieldLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  twoColRow: {
    flexDirection: 'row',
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
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  qualityChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(91, 81, 120, 0.18)',
  },
  qualityChipSelected: {
    backgroundColor: Colors.roseAccessible,
    borderColor: Colors.roseAccessible,
  },
  qualityChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.deepCharcoal,
  },
  qualityChipTextSelected: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
  },
  primaryButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.roseAccessible,
    borderRadius: Radii.button,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
  },
  primaryButtonLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.white,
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
    color: Colors.roseAccessible,
  },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(140, 86, 91, 0.14)',
    padding: Spacing.lg,
    gap: Spacing.xs + 3,
  },
  emptyMoonBadge: {
    width: 40,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.roseSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  emptyTitle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 14,
    lineHeight: 19,
    color: Colors.deepGreen,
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
  },
  historyCopy: {
    flex: 1,
    gap: 2,
  },
  historyPrimary: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
  },
  historyMeta: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  historyDate: {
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
