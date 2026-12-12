import { LinearGradient } from 'expo-linear-gradient';
import { Activity, Compass, Plus } from 'lucide-react-native';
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
import { WellnessBackHeader } from '@/components/wellness/WellnessBackHeader';
import { useWellnessSession } from '@/context/WellnessSessionContext';
import { useDashboardNavigation } from '@/hooks/useDashboardNavigation';
import { submitActivityLog } from '@/services/wellnessService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';
import type { ActivityCategory, ActivityLogEntry } from '@/types/wellness';
import { sanitizeIntegerInput } from '@/utils/onboardingValidation';

const ACTIVITY_OPTIONS: readonly { id: ActivityCategory; label: string }[] = [
  { id: 'walking', label: 'Walking' },
  { id: 'yoga_flow', label: 'Yoga Flow' },
  { id: 'strength', label: 'Strength' },
  { id: 'cycling', label: 'Cycling' },
  { id: 'stretching', label: 'Stretching' },
  { id: 'other', label: 'Other' },
];

const webInputReset = {
  outlineStyle: 'none',
} as unknown as TextStyle;

export function WellnessActivityScreen() {
  const { activityEntries, addActivityEntry } = useWellnessSession();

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

  const [activityType, setActivityType] = useState<ActivityCategory | null>(null);
  const [customLabel, setCustomLabel] = useState('');
  const [durationInput, setDurationInput] = useState('');
  const [dateInput, setDateInput] = useState(() =>
    new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })
  );
  const [errorText, setErrorText] = useState<string | null>(null);

  const sessionMinutes = useMemo(
    () => activityEntries.reduce((sum, item) => sum + item.durationMinutes, 0),
    [activityEntries]
  );

  const handleRecordActivity = async () => {
    if (!activityType) {
      setErrorText('Select an activity type.');
      return;
    }

    const mins = Number(durationInput.trim());
    if (!durationInput.trim() || !Number.isFinite(mins) || mins <= 0 || mins > 600) {
      setErrorText('Enter a valid duration between 1 and 600 minutes.');
      return;
    }

    if (activityType === 'other' && !customLabel.trim()) {
      setErrorText('Describe your activity when selecting Other.');
      return;
    }

    const newEntry: ActivityLogEntry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      activityType,
      customLabel: activityType === 'other' ? customLabel.trim() : undefined,
      durationMinutes: mins,
      sessionDateLabel: dateInput.trim() || 'Today',
      source: 'manual_session',
    };

    addActivityEntry(newEntry);
    setDurationInput('');
    setCustomLabel('');
    setErrorText(null);

    const result = await submitActivityLog({ durationMinutes: mins });
    setNotice({
      key: 'activity_session_log',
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
            title="Activity Tracker"
            accentColor={Colors.forestGreen}
            isDesktop={isDesktop}
            onBackToWellness={() => navigateToRoute('/wellness')}
          />

          {/* Energetic Forest-to-Sage Movement Hero */}
          <LinearGradient
            colors={[Colors.forestGreen, '#335D4B', '#4B745F']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.heroBanner,
              Platform.OS === 'web' ? Shadows.subtle : null,
            ]}>
            <View style={styles.heroIconRing}>
              <Activity size={24} color={Colors.white} strokeWidth={1.9} />
            </View>
            <View style={styles.heroCopy}>
              <Text style={styles.heroQuote}>Move with intention, honour your energy.</Text>
              <Text style={styles.heroStatus}>
                {activityEntries.length > 0
                  ? `${activityEntries.length} session(s) · ${sessionMinutes} min recorded`
                  : 'No movement logged yet'}
              </Text>
            </View>
          </LinearGradient>

          <DashboardNoticeBar
            notice={notice}
            onDismiss={clearNotice}
            onPreviewLogin={navigateToLoginPreview}
          />

          <View style={isDesktop ? styles.desktopColumns : styles.mobileStack}>
            {/* Left: Sage Soft Manual Activity Logger */}
            <View
              style={[
                styles.loggerCard,
                isDesktop ? styles.colPrimary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.cardHeader}>
                <View style={styles.sageIconBox}>
                  <Activity size={18} color={Colors.forestGreen} strokeWidth={1.9} />
                </View>
                <Text style={styles.cardTitle}>Log Activity Session</Text>
              </View>

              <Text style={styles.fieldLabel}>Activity type</Text>
              <View style={styles.chipsRow}>
                {ACTIVITY_OPTIONS.map((opt) => {
                  const selected = activityType === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => {
                        setActivityType(opt.id);
                        if (errorText) setErrorText(null);
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      style={({ pressed }) => [
                        styles.optionChip,
                        selected ? styles.optionChipSelected : null,
                        pressed ? styles.pressed : null,
                        Platform.OS === 'web' ? (styles.webPointer as object) : null,
                      ]}>
                      <Text
                        style={[
                          styles.optionChipText,
                          selected ? styles.optionChipTextSelected : null,
                        ]}>
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {activityType === 'other' ? (
                <TextInput
                  value={customLabel}
                  onChangeText={(val) => {
                    setCustomLabel(val);
                    if (errorText) setErrorText(null);
                  }}
                  placeholder="Activity name (e.g. Swimming)"
                  placeholderTextColor={Colors.textMuted}
                  style={[styles.textInput, Platform.OS === 'web' ? webInputReset : null]}
                />
              ) : null}

              <View style={styles.twoColRow}>
                <View style={styles.colItem}>
                  <Text style={styles.fieldLabel}>Duration (minutes)</Text>
                  <TextInput
                    value={durationInput}
                    onChangeText={(val) => {
                      setDurationInput(sanitizeIntegerInput(val));
                      if (errorText) setErrorText(null);
                    }}
                    placeholder="e.g. 30"
                    placeholderTextColor={Colors.textMuted}
                    keyboardType="number-pad"
                    style={[styles.textInput, Platform.OS === 'web' ? webInputReset : null]}
                  />
                </View>

                <View style={styles.colItem}>
                  <Text style={styles.fieldLabel}>Session date</Text>
                  <TextInput
                    value={dateInput}
                    onChangeText={setDateInput}
                    placeholder="Session date"
                    placeholderTextColor={Colors.textMuted}
                    style={[styles.textInput, Platform.OS === 'web' ? webInputReset : null]}
                  />
                </View>
              </View>

              {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

              <Pressable
                onPress={handleRecordActivity}
                accessibilityRole="button"
                accessibilityLabel="Record physical activity"
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed ? styles.pressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <Plus size={15} color={Colors.white} strokeWidth={2.2} />
                <Text style={styles.primaryButtonLabel}>Record Activity</Text>
              </Pressable>
            </View>

            {/* Right: Warm Sand Activity History */}
            <View
              style={[
                styles.historyCard,
                isDesktop ? styles.colSecondary : null,
                Platform.OS === 'web' ? Shadows.subtle : null,
              ]}>
              <View style={styles.historyHeader}>
                <Text style={styles.cardTitle}>Activity History</Text>
                {activityEntries.length > 0 ? (
                  <Text style={styles.sessionTag}>Manual entry · Session only</Text>
                ) : null}
              </View>

              {activityEntries.length === 0 ? (
                <View style={styles.emptyBox}>
                  <View style={styles.emptyCompassBadge}>
                    <Compass size={20} color={Colors.terracottaAccessible} strokeWidth={1.8} />
                  </View>
                  <Text style={styles.emptyTitle}>No activity history recorded yet</Text>
                  <Text style={styles.emptyBody}>
                    Manual sessions appear here. Step counts and workout sync await backend
                    integration.
                  </Text>
                </View>
              ) : (
                <View style={styles.historyList}>
                  {activityEntries.map((entry) => {
                    const label =
                      entry.customLabel ??
                      ACTIVITY_OPTIONS.find((opt) => opt.id === entry.activityType)?.label ??
                      'Activity';
                    return (
                      <View key={entry.id} style={styles.historyRow}>
                        <Text style={styles.historyPrimary}>
                          {label} · {entry.durationMinutes} min
                        </Text>
                        <Text style={styles.historyDate}>{entry.sessionDateLabel}</Text>
                      </View>
                    );
                  })}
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
    padding: Spacing.xl,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Spacing.md + 2,
  },
  heroIconRing: {
    width: 56,
    height: 56,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCopy: {
    flex: 1,
    minWidth: 220,
    gap: 4,
  },
  heroQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
    color: Colors.white,
  },
  heroStatus: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 19,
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
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  historyCard: {
    backgroundColor: Colors.warmSand,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.md + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  sageIconBox: {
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
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  optionChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.16)',
  },
  optionChipSelected: {
    backgroundColor: Colors.forestGreen,
    borderColor: Colors.forestGreen,
  },
  optionChipText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 17,
    color: Colors.deepCharcoal,
  },
  optionChipTextSelected: {
    color: Colors.white,
    fontFamily: FontFamilies.bodySemiBold,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  colItem: {
    flex: 1,
    minWidth: 0,
    gap: 6,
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
    backgroundColor: Colors.terracottaAccessible,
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
    color: Colors.forestGreen,
  },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.lg,
    gap: Spacing.xs + 3,
  },
  emptyCompassBadge: {
    width: 40,
    height: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.peachSoft,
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
    gap: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
  },
  historyPrimary: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: Colors.deepCharcoal,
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
