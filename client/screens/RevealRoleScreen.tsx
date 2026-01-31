import React, { useState } from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  FadeIn,
  FadeInUp,
  FadeOut,
  ZoomIn,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "RevealRole">;

export default function RevealRoleScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const {
    players,
    playerOrder,
    currentPlayerIndex,
    setCurrentPlayerIndex,
    secretWord,
    roleRevealed,
    setRoleRevealed,
    setGameState,
  } = useGame();
  const [showRole, setShowRole] = useState(false);

  const currentOrderIndex = playerOrder[currentPlayerIndex];
  const currentPlayer = players[currentOrderIndex];
  const isLastPlayer = currentPlayerIndex === players.length - 1;

  const handleReveal = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowRole(true);
    setRoleRevealed(true);
  };

  const handleConfirm = () => {
    if (isLastPlayer) {
      navigation.replace("QuestionRound");
    } else {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
      setShowRole(false);
      setRoleRevealed(false);
    }
  };

  if (!currentPlayer) {
    return null;
  }

  const isImpostor = currentPlayer.isImpostor;

  return (
    <LinearGradient
      colors={
        isImpostor && showRole
          ? ["#3A1A1F", "#1D1D1F", "#1D1D1F"]
          : ["#1A2A2F", "#1D1D1F", "#1D1D1F"]
      }
      style={styles.container}
    >
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["4xl"],
            paddingBottom: insets.bottom + Spacing["4xl"],
          },
        ]}
      >
        {!showRole ? (
          <Pressable style={styles.revealArea} onPress={handleReveal}>
            <Animated.View
              entering={FadeIn.duration(500)}
              style={styles.centerContent}
            >
              <ThemedText type="body" style={styles.passText}>
                Passe o celular para
              </ThemedText>
              <ThemedText style={styles.playerName}>{currentPlayer.name}</ThemedText>
              <ThemedText type="small" style={styles.tapText}>
                Toque para revelar seu papel
              </ThemedText>
            </Animated.View>
          </Pressable>
        ) : (
          <Animated.View
            entering={ZoomIn.duration(400)}
            style={styles.roleContainer}
          >
            {isImpostor ? (
              <>
                <Image
                  source={require("../../assets/images/impostor-reveal.png")}
                  style={styles.roleImage}
                  resizeMode="contain"
                />
                <ThemedText style={styles.impostorTitle}>
                  VOCÊ É O IMPOSTOR
                </ThemedText>
                <ThemedText type="body" style={styles.impostorSubtitle}>
                  Tente descobrir a palavra secreta através das respostas dos
                  outros jogadores
                </ThemedText>
              </>
            ) : (
              <>
                <Image
                  source={require("../../assets/images/word-reveal.png")}
                  style={styles.roleImage}
                  resizeMode="contain"
                />
                <ThemedText type="body" style={styles.wordLabel}>
                  A palavra secreta é:
                </ThemedText>
                <View style={styles.wordCard}>
                  <ThemedText style={styles.secretWord}>{secretWord}</ThemedText>
                </View>
                <ThemedText type="small" style={styles.wordHint}>
                  Não revele a palavra!
                </ThemedText>
              </>
            )}
          </Animated.View>
        )}

        {showRole ? (
          <Animated.View entering={FadeInUp.duration(300).delay(200)}>
            <GameButton variant="primary" size="large" onPress={handleConfirm}>
              Entendi
            </GameButton>
          </Animated.View>
        ) : null}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing["2xl"],
    justifyContent: "space-between",
  },
  revealArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContent: {
    alignItems: "center",
  },
  passText: {
    color: GameColors.textSecondary,
    marginBottom: Spacing.sm,
  },
  playerName: {
    fontSize: 42,
    fontWeight: "800",
    color: GameColors.textPrimary,
    textAlign: "center",
  },
  tapText: {
    color: GameColors.textSecondary,
    marginTop: Spacing["3xl"],
    opacity: 0.7,
  },
  roleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  roleImage: {
    width: 120,
    height: 120,
    marginBottom: Spacing["2xl"],
  },
  impostorTitle: {
    fontSize: 36,
    fontWeight: "800",
    color: GameColors.primary,
    textAlign: "center",
    letterSpacing: 2,
  },
  impostorSubtitle: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  wordLabel: {
    color: GameColors.textSecondary,
    marginBottom: Spacing.lg,
  },
  wordCard: {
    backgroundColor: GameColors.surface,
    paddingVertical: Spacing["2xl"],
    paddingHorizontal: Spacing["4xl"],
    borderRadius: BorderRadius.xl,
    borderWidth: 2,
    borderColor: GameColors.success,
  },
  secretWord: {
    fontSize: 36,
    fontWeight: "800",
    color: GameColors.success,
    textAlign: "center",
  },
  wordHint: {
    color: GameColors.warning,
    marginTop: Spacing.xl,
    fontWeight: "600",
  },
});
