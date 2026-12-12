import { Calendar, ChevronDown, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Colors, FontFamilies, Radii, Shadows, Spacing, Typography } from '@/theme/tokens';
import type { DateOfBirthValue } from '@/types/onboarding';
import {
  calculateAgeFromDob,
  formatDobDisplay,
  getDaysInMonth,
  MAX_ONBOARDING_AGE,
  MIN_ONBOARDING_AGE,
} from '@/utils/onboardingValidation';

interface DateOfBirthFieldProps {
  value: DateOfBirthValue | null;
  onChange: (nextDob: DateOfBirthValue) => void;
  error?: string;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function DateOfBirthField({ value, onChange, error }: DateOfBirthFieldProps) {
  const currentYear = new Date().getFullYear();
  const maxYear = currentYear - MIN_ONBOARDING_AGE;
  const minYear = currentYear - MAX_ONBOARDING_AGE;

  const years = useMemo(() => {
    const list: number[] = [];
    for (let y = maxYear; y >= minYear; y -= 1) {
      list.push(y);
    }
    return list;
  }, [maxYear, minYear]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftYear, setDraftYear] = useState<number>(value?.year ?? currentYear - 25);
  const [draftMonth, setDraftMonth] = useState<number>(value?.month ?? 6);
  const [draftDay, setDraftDay] = useState<number>(value?.day ?? 15);

  const daysInDraftMonth = getDaysInMonth(draftYear, draftMonth);
  const clampedDraftDay = Math.min(draftDay, daysInDraftMonth);

  const days = useMemo(() => {
    const list: number[] = [];
    for (let d = 1; d <= daysInDraftMonth; d += 1) {
      list.push(d);
    }
    return list;
  }, [daysInDraftMonth]);

  const openModal = () => {
    setDraftYear(value?.year ?? currentYear - 25);
    setDraftMonth(value?.month ?? 6);
    setDraftDay(value?.day ?? 15);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    onChange({
      year: draftYear,
      month: draftMonth,
      day: clampedDraftDay,
    });
    setIsModalOpen(false);
  };

  const selectedAge = value ? calculateAgeFromDob(value) : null;
  const draftAge = calculateAgeFromDob({
    year: draftYear,
    month: draftMonth,
    day: clampedDraftDay,
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Date of birth</Text>
        {selectedAge !== null && selectedAge >= MIN_ONBOARDING_AGE ? (
          <View style={styles.agePill}>
            <Text style={styles.agePillText}>{selectedAge} yrs</Text>
          </View>
        ) : null}
      </View>

      <Pressable
        onPress={openModal}
        accessibilityRole="button"
        accessibilityLabel="Select date of birth"
        style={({ pressed }) => [
          styles.trigger,
          error ? styles.triggerError : null,
          pressed ? styles.triggerPressed : null,
          Platform.OS === 'web' ? (styles.webPointer as object) : null,
        ]}>
        <View style={styles.leftGroup}>
          <Calendar size={18} color={Colors.textMuted} strokeWidth={1.8} />
          <Text style={[styles.valueText, !value ? styles.placeholderText : null]}>
            {value ? formatDobDisplay(value) : 'Select your date of birth'}
          </Text>
        </View>
        <ChevronDown size={18} color={Colors.textSecondary} strokeWidth={1.8} />
      </Pressable>

      {error ? (
        <Text style={styles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : (
        <Text style={styles.helperText}>Used to calculate your age for safe movement pacing.</Text>
      )}

      <Modal
        visible={isModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalOpen(false)}>
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsModalOpen(false)} />

          <View style={[styles.modalCard, Shadows.subtle]}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Date of birth</Text>
                <Text style={styles.modalSubtitle}>
                  {formatDobDisplay({ year: draftYear, month: draftMonth, day: clampedDraftDay })} ·{' '}
                  {draftAge} years
                </Text>
              </View>

              <Pressable
                onPress={() => setIsModalOpen(false)}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Close date picker"
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed ? styles.triggerPressed : null,
                  Platform.OS === 'web' ? (styles.webPointer as object) : null,
                ]}>
                <X size={18} color={Colors.textSecondary} strokeWidth={2} />
              </Pressable>
            </View>

            <View style={styles.columnsRow}>
              <View style={[styles.columnBox, styles.monthColumn]}>
                <Text style={styles.columnHeading}>Month</Text>
                <ScrollView
                  style={styles.scrollColumn}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled>
                  {MONTHS.map((monthName, idx) => {
                    const monthNumber = idx + 1;
                    const active = monthNumber === draftMonth;
                    return (
                      <Pressable
                        key={monthName}
                        onPress={() => setDraftMonth(monthNumber)}
                        style={[
                          styles.pickerItem,
                          active ? styles.pickerItemActive : null,
                          Platform.OS === 'web' ? (styles.webPointer as object) : null,
                        ]}>
                        <Text
                          style={[
                            styles.pickerItemText,
                            active ? styles.pickerItemTextActive : null,
                          ]}>
                          {monthName}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>

              <View style={[styles.columnBox, styles.dayColumn]}>
                <Text style={styles.columnHeading}>Day</Text>
                <ScrollView
                  style={styles.scrollColumn}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled>
                  {days.map((dayNum) => {
                    const active = dayNum === clampedDraftDay;
                    return (
                      <Pressable
                        key={dayNum}
                        onPress={() => setDraftDay(dayNum)}
                        style={[
                          styles.pickerItem,
                          active ? styles.pickerItemActive : null,
                          Platform.OS === 'web' ? (styles.webPointer as object) : null,
                        ]}>
                        <Text
                          style={[
                            styles.pickerItemText,
                            active ? styles.pickerItemTextActive : null,
                          ]}>
                          {String(dayNum).padStart(2, '0')}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>

              <View style={[styles.columnBox, styles.yearColumn]}>
                <Text style={styles.columnHeading}>Year</Text>
                <ScrollView
                  style={styles.scrollColumn}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled>
                  {years.map((yearNum) => {
                    const active = yearNum === draftYear;
                    return (
                      <Pressable
                        key={yearNum}
                        onPress={() => setDraftYear(yearNum)}
                        style={[
                          styles.pickerItem,
                          active ? styles.pickerItemActive : null,
                          Platform.OS === 'web' ? (styles.webPointer as object) : null,
                        ]}>
                        <Text
                          style={[
                            styles.pickerItemText,
                            active ? styles.pickerItemTextActive : null,
                          ]}>
                          {yearNum}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>
            </View>

            <PrimaryButton label="Confirm date" onPress={handleConfirm} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.xs + 2,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    ...Typography.label,
    color: Colors.textPrimary,
  },
  agePill: {
    backgroundColor: Colors.paleSage,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  agePillText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: Colors.forestGreen,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderWidth: 1.25,
    borderColor: Colors.borderSubtle,
    borderRadius: Radii.input,
    minHeight: 52,
    paddingHorizontal: Spacing.md + 2,
  },
  triggerError: {
    borderColor: Colors.error,
    backgroundColor: Colors.surfaceInput,
  },
  triggerPressed: {
    opacity: 0.78,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flex: 1,
    minWidth: 0,
  },
  valueText: {
    ...Typography.input,
    color: Colors.textPrimary,
  },
  placeholderText: {
    color: Colors.textMuted,
  },
  errorText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: Colors.error,
    marginTop: 1,
  },
  helperText: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(25, 55, 45, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: Colors.warmIvory,
    borderRadius: Radii.card + 2,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  modalTitle: {
    ...Typography.cardTitle,
    color: Colors.textPrimary,
  },
  modalSubtitle: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.forestGreen,
    marginTop: 2,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: Radii.sm,
    backgroundColor: Colors.paleSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  columnsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    height: 230,
  },
  columnBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    gap: Spacing.xs,
  },
  monthColumn: {
    flex: 1.5,
  },
  dayColumn: {
    flex: 0.85,
  },
  yearColumn: {
    flex: 1.1,
  },
  columnHeading: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingBottom: 2,
  },
  scrollColumn: {
    flex: 1,
  },
  pickerItem: {
    paddingVertical: 8,
    paddingHorizontal: Spacing.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  pickerItemActive: {
    backgroundColor: Colors.forestGreen,
  },
  pickerItemText: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 19,
    color: Colors.textPrimary,
  },
  pickerItemTextActive: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.white,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
