import React, { useState } from "react";
import { StyleSheet, View, Pressable, Modal } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { clearRankings } = useGame();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleClearRankings = async () => {
    await clearRankings();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowConfirmModal(false);
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
        },
      ]}
    >
      <View style={styles.section}>
        <ThemedText type="small" style={styles.sectionTitle}>
          DADOS
        </ThemedText>
        <Pressable
          style={styles.settingRow}
          onPress={() => setShowConfirmModal(true)}
        >
          <View style={styles.settingContent}>
            <Feather name="trash-2" size={20} color={GameColors.primary} />
            <ThemedText type="body" style={styles.settingLabel}>
              Limpar Ranking
            </ThemedText>
          </View>
          <Feather name="chevron-right" size={20} color={GameColors.textSecondary} />
        </Pressable>
      </View>

      <View style={styles.section}>
        <ThemedText type="small" style={styles.sectionTitle}>
          SOBRE
        </ThemedText>
        <View style={styles.aboutCard}>
          <ThemedText type="h4" style={styles.appName}>
            IMPOSTOR
          </ThemedText>
          <ThemedText type="small" style={styles.version}>
            Versão 1.0.0
          </ThemedText>
          <ThemedText type="body" style={styles.description}>
            Um jogo de festa social para descobrir o impostor que não sabe a
            palavra secreta.
          </ThemedText>
        </View>
      </View>

      <View style={styles.rulesSection}>
        <ThemedText type="small" style={styles.sectionTitle}>
          REGRAS
        </ThemedText>
        <View style={styles.ruleCard}>
          <ThemedText type="body" style={styles.ruleTitle}>
            Como Jogar
          </ThemedText>
          <View style={styles.ruleItem}>
            <ThemedText type="body" style={styles.ruleBullet}>1.</ThemedText>
            <ThemedText type="small" style={styles.ruleText}>
              Jogadores normais veem a palavra secreta
            </ThemedText>
          </View>
          <View style={styles.ruleItem}>
            <ThemedText type="body" style={styles.ruleBullet}>2.</ThemedText>
            <ThemedText type="small" style={styles.ruleText}>
              Impostores não sabem a palavra
            </ThemedText>
          </View>
          <View style={styles.ruleItem}>
            <ThemedText type="body" style={styles.ruleBullet}>3.</ThemedText>
            <ThemedText type="small" style={styles.ruleText}>
              Respondam perguntas sem revelar demais
            </ThemedText>
          </View>
          <View style={styles.ruleItem}>
            <ThemedText type="body" style={styles.ruleBullet}>4.</ThemedText>
            <ThemedText type="small" style={styles.ruleText}>
              Votem em quem acham ser o impostor
            </ThemedText>
          </View>
        </View>
      </View>

      <Modal
        visible={showConfirmModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowConfirmModal(false)}
        >
          <Animated.View
            entering={FadeIn.duration(200)}
            exiting={FadeOut.duration(150)}
            style={styles.modalContent}
          >
            <ThemedText type="h4" style={styles.modalTitle}>
              Limpar Ranking?
            </ThemedText>
            <ThemedText type="body" style={styles.modalText}>
              Todos os dados de ranking serão apagados permanentemente.
            </ThemedText>
            <View style={styles.modalButtons}>
              <GameButton
                variant="secondary"
                onPress={() => setShowConfirmModal(false)}
                style={styles.modalButton}
              >
                Cancelar
              </GameButton>
              <GameButton
                variant="primary"
                onPress={handleClearRankings}
                style={styles.modalButton}
              >
                Limpar
              </GameButton>
            </View>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GameColors.background,
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    color: GameColors.textSecondary,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
    fontWeight: "600",
    letterSpacing: 1,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
  settingContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  settingLabel: {
    color: GameColors.textPrimary,
  },
  aboutCard: {
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    alignItems: "center",
  },
  appName: {
    color: GameColors.primary,
    fontWeight: "800",
    letterSpacing: 2,
  },
  version: {
    color: GameColors.textSecondary,
    marginTop: Spacing.xs,
  },
  description: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.md,
  },
  rulesSection: {
    flex: 1,
  },
  ruleCard: {
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
  },
  ruleTitle: {
    color: GameColors.textPrimary,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  ruleItem: {
    flexDirection: "row",
    marginTop: Spacing.sm,
    paddingRight: Spacing.md,
  },
  ruleBullet: {
    color: GameColors.primary,
    fontWeight: "700",
    width: 24,
  },
  ruleText: {
    color: GameColors.textSecondary,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    width: "100%",
    maxWidth: 320,
  },
  modalTitle: {
    color: GameColors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  modalText: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  modalButton: {
    flex: 1,
  },
});
