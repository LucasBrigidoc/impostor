import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn, FadeInUp, SlideInRight, SlideOutLeft } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "QuestionRound">;

export default function QuestionRoundScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const {
    players,
    playerOrder,
    questions,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    currentRound,
    totalRounds,
  } = useGame();

  const [showPassScreen, setShowPassScreen] = useState(true);

  const questionsPerRound = players.length;
  const roundStartIndex = (currentRound - 1) * questionsPerRound;
  const currentQuestionInRound = currentQuestionIndex - roundStartIndex;
  const isLastQuestion = currentQuestionInRound === questionsPerRound - 1;

  const currentOrderIndex = playerOrder[currentQuestionInRound % players.length];
  const currentPlayer = players[currentOrderIndex];
  const currentQuestion = questions[currentQuestionIndex];

  const handleShowQuestion = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowPassScreen(false);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      if (currentRound < totalRounds) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setShowPassScreen(true);
      } else {
        navigation.replace("VotingRound");
      }
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowPassScreen(true);
    }
  };

  if (!currentPlayer || !currentQuestion) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["2xl"],
        },
      ]}
    >
      {showPassScreen ? (
        <Animated.View
          entering={FadeIn.duration(300)}
          style={styles.passContainer}
        >
          <ThemedText type="body" style={styles.passLabel}>
            Agora é a vez de
          </ThemedText>
          <ThemedText style={styles.playerName}>{currentPlayer.name}</ThemedText>
          <ThemedText type="small" style={styles.roundInfo}>
            Rodada {currentRound} de {totalRounds}
          </ThemedText>
          <GameButton
            variant="primary"
            size="large"
            onPress={handleShowQuestion}
            style={styles.showButton}
          >
            Ver Pergunta
          </GameButton>
        </Animated.View>
      ) : (
        <Animated.View
          entering={SlideInRight.duration(300)}
          exiting={SlideOutLeft.duration(200)}
          style={styles.questionContainer}
        >
          <View style={styles.header}>
            <ThemedText type="h4" style={styles.turnText}>
              {currentPlayer.name}
            </ThemedText>
            <View style={styles.progressBadge}>
              <ThemedText type="small" style={styles.progressText}>
                {currentQuestionInRound + 1}/{questionsPerRound}
              </ThemedText>
            </View>
          </View>

          <View style={styles.questionCard}>
            <ThemedText style={styles.questionText}>{currentQuestion}</ThemedText>
          </View>

          <ThemedText type="small" style={styles.instructionText}>
            Responda em voz alta para todos ouvirem!
          </ThemedText>

          <View style={styles.buttonContainer}>
            <GameButton variant="primary" size="large" onPress={handleNext}>
              {isLastQuestion && currentRound >= totalRounds
                ? "Ir para Votação"
                : "Próximo"}
            </GameButton>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GameColors.background,
    paddingHorizontal: Spacing.lg,
  },
  passContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  passLabel: {
    color: GameColors.textSecondary,
  },
  playerName: {
    fontSize: 36,
    fontWeight: "800",
    color: GameColors.textPrimary,
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  roundInfo: {
    color: GameColors.textSecondary,
    marginTop: Spacing.xl,
  },
  showButton: {
    marginTop: Spacing["4xl"],
    width: "100%",
  },
  questionContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  turnText: {
    color: GameColors.textPrimary,
  },
  progressBadge: {
    backgroundColor: GameColors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  progressText: {
    color: GameColors.textSecondary,
    fontWeight: "600",
  },
  questionCard: {
    flex: 1,
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing["2xl"],
    justifyContent: "center",
    alignItems: "center",
  },
  questionText: {
    fontSize: 28,
    fontWeight: "700",
    color: GameColors.textPrimary,
    textAlign: "center",
    lineHeight: 38,
  },
  instructionText: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xl,
  },
  buttonContainer: {
    marginTop: Spacing.xl,
  },
});
