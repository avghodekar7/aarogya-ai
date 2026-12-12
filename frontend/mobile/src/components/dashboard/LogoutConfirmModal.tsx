import { type Href, useRouter } from 'expo-router';
import { Info, LogOut, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { requestAccountLogout } from '@/services/profileService';
import { Colors, FontFamilies, Radii, Shadows, Spacing } from '@/theme/tokens';

interface LogoutConfirmModalProps {
  visible: boolean;
  onClose: () => void;
}

export function LogoutConfirmModal({ visible, onClose }: LogoutConfirmModalProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  const handleClose = () => {
    setResultMessage(null);
    setIsSubmitting(false);
    onClose();
  };

  const handleConfirmLogout = async () => {
    setIsSubmitting(true);
    try {
      const result = await requestAccountLogout();
      setResultMessage(result.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreviewLogin = () => {
    handleClose();
    router.push('/' as Href);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <View style={[styles.dialog, Shadows.subtle]}>
          <View style={styles.headerRow}>
            <View style={styles.iconBox}>
              <LogOut size={19} color={Colors.terracottaAccessible} strokeWidth={2} />
            </View>
            <View style={styles.headerCopy}>
              <Text style={styles.title}>Sign Out</Text>
              <Text style={styles.subtitle}>Account session check</Text>
            </View>
            <Pressable
              onPress={handleClose}
              accessibilityRole="button"
              accessibilityLabel="Close sign out dialog"
              style={({ pressed }) => [
                styles.closeButton,
                pressed ? styles.pressed : null,
                Platform.OS === 'web' ? (styles.webPointer as object) : null,
              ]}>
              <X size={18} color={Colors.textSecondary} strokeWidth={2} />
            </Pressable>
          </View>

          {resultMessage ? (
            <View style={styles.resultBox}>
              <Info size={16} color={Colors.forestGreen} strokeWidth={2} />
              <Text style={styles.resultText}>{resultMessage}</Text>
            </View>
          ) : (
            <Text style={styles.body}>
              Are you sure you want to sign out of Aarogya AI? Backend authentication is not yet
              connected, so confirming will verify sign-out readiness without terminating a real
              session.
            </Text>
          )}

          <View style={styles.actionsRow}>
            {resultMessage ? (
              <>
                <Pressable
                  onPress={handlePreviewLogin}
                  accessibilityRole="button"
                  accessibilityLabel="Preview Login Screen"
                  style={({ pressed }) => [
                    styles.secondaryBtn,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.secondaryBtnText}>Preview Login Screen</Text>
                </Pressable>
                <Pressable
                  onPress={handleClose}
                  accessibilityRole="button"
                  accessibilityLabel="Done"
                  style={({ pressed }) => [
                    styles.primaryBtn,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.primaryBtnText}>Done</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Pressable
                  onPress={handleClose}
                  disabled={isSubmitting}
                  accessibilityRole="button"
                  accessibilityLabel="Cancel sign out"
                  style={({ pressed }) => [
                    styles.secondaryBtn,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  <Text style={styles.secondaryBtnText}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleConfirmLogout}
                  disabled={isSubmitting}
                  accessibilityRole="button"
                  accessibilityLabel="Confirm sign out"
                  style={({ pressed }) => [
                    styles.confirmBtn,
                    pressed ? styles.pressed : null,
                    Platform.OS === 'web' ? (styles.webPointer as object) : null,
                  ]}>
                  {isSubmitting ? (
                    <ActivityIndicator size="small" color={Colors.white} />
                  ) : (
                    <Text style={styles.confirmBtnText}>Confirm</Text>
                  )}
                </Pressable>
              </>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(25, 55, 45, 0.42)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  dialog: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: Radii.sm,
    backgroundColor: Colors.peachSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 18,
    lineHeight: 23,
    color: Colors.deepCharcoal,
  },
  subtitle: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 12.5,
    lineHeight: 16,
    color: Colors.textMuted,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: Radii.pill,
    backgroundColor: Colors.warmSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
  },
  resultBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    backgroundColor: Colors.sageSoft,
    borderRadius: Radii.input,
    borderWidth: 1,
    borderColor: 'rgba(36, 75, 60, 0.18)',
    padding: Spacing.md,
  },
  resultText: {
    flex: 1,
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.deepGreen,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  secondaryBtn: {
    paddingHorizontal: Spacing.md + 4,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    backgroundColor: Colors.warmAlabaster,
  },
  secondaryBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    color: Colors.deepCharcoal,
  },
  primaryBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    backgroundColor: Colors.forestGreen,
  },
  primaryBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    color: Colors.white,
  },
  confirmBtn: {
    minWidth: 96,
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    backgroundColor: Colors.terracottaAccessible,
  },
  confirmBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 13.5,
    color: Colors.white,
  },
  pressed: {
    opacity: 0.85,
  },
  webPointer: {
    cursor: 'pointer',
  },
});
