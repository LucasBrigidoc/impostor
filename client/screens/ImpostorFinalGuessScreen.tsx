import React, { useState, useMemo } from "react";
import { StyleSheet, View, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn, FadeInUp, ZoomIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { VoteOption } from "@/components/VoteOption";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { getWordOptions } from "@/data/gameData";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ImpostorFinalGuess">;

export default function ImpostorFinalGuessScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const {
    players,
    category,
    secretWord,
    selectedWordOption,
    setSelectedWordOption,
    calculateScores,
  } = useGame();

  const [hasGuessed, setHasGuessed] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const impostors = players.filter((p) => p.isImpostor);
  const selectedImpostor = impostors[Math.floor(Math.random() * impostors.length)];

  const wordOptions = useMemo(() => {
    if (!category || !secretWord) return [];
    return getWordOptions(category, secretWord);
  }, [category, secretWord]);

  const handleConfirmGuess = () => {
    if (!selectedWordOption) return;

    const correct = selectedWordOption === secretWord;
    setIsCorrect(correct);
    setHasGuessed(true);

    if (correct) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }

    calculateScores();
  };

  const handleContinue = () => {
    navigation.replace("RoundSummary");
  };

  if (!selectedImpostor) {
    return null;
  }

  return (
    <LinearGradient
      colors={["#3A1A1F", GameColors.background, GameColors.background]}
      style={styles.container}
    >
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["4xl"],
            paddingBottom: insets.bottom + Spacing["2xl"],
          },
        ]}
      >
        {!hasGuessed ? (
          <Animated.View entering={FadeIn.duration(400)} style={styles.guessContainer}>
            <ThemedText style={styles.title}>Última Chance!</ThemedText>
            <ThemedText type="body" style={styles.subtitle}>
              {selectedImpostor.name}, tente adivinhar a palavra secreta
            </ThemedText>

            <FlatList
              data={wordOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <VoteOption
                  name={item}
                  selected={selectedWordOption === item}
                  onPress={() => setSelectedWordOption(item)}
                />
              )}
              contentContainerStyle={styles.listContent}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              showsVerticalScrollIndicator={false}
            />

            <GameButton
              variant="primary"
              size="large"
              disabled={!selectedWordOption}
              onPress={handleConfirmGuess}
            >
              Confirmar
            </GameButton>
          </Animated.View>
        ) : (
          <Animated.View
            entering={ZoomIn.duration(400)}
            style={styles.resultContainer}
          >
            <View
              style={[
                styles.resultCircle,
                {
                  borderColor: isCorrect
                    ? GameColors.success
                    : GameColors.primary,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.resultEmoji,
                  { color: isCorrect ? GameColors.success : GameColors.primary },
                ]}
              >
                {isCorrect ? "!" : "X"}
              </ThemedText>
            </View>

            <ThemedText
              style={[
                styles.resultTitle,
                { color: isCorrect ? GameColors.success : GameColors.primary },
              ]}
            >
              {isCorrect ? "Acertou!" : "Errou!"}
            </ThemedText>

            <ThemedText type="body" style={styles.resultSubtitle}>
              {isCorrect
                ? `${selectedImpostor.name} adivinhou a palavra!`
                : `A palavra era: ${secretWord}`}
            </ThemedText>

            {isCorrect ? (
              <View style={styles.bonusCard}>
                <ThemedText type="h4" style={styles.bonusText}>
                  +3 pontos para {selectedImpostor.name}
                </ThemedText>
              </View>
            ) : (
              <View style={styles.penaltyCard}>
                <ThemedText type="body" style={styles.penaltyText}>
                  +1 ponto para cada jogador normal
                </ThemedText>
              </View>
            )}

            <View style={styles.buttonContainer}>
              <GameButton variant="primary" size="large" onPress={handleContinue}>
                Ver Pontuação
              </GameButton>
            </View>
          </Animated.View>
        )}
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
    paddingHorizontal: Spacing.lg,
  },
  guessContainer: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: GameColors.primary,
    textAlign: "center",
  },
  subtitle: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: Spacing.lg,
  },
  separator: {
    height: Spacing.sm,
  },
  resultContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  resultCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: GameColors.surface,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    marginBottom: Spacing.xl,
  },
  resultEmoji: {
    fontSize: 48,
    fontWeight: "800",
  },
  resultTitle: {
    fontSize: 36,
    fontWeight: "800",
    marginBottom: Spacing.md,
  },
  resultSubtitle: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  bonusCard: {
    backgroundColor: GameColors.success + "20",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: GameColors.success,
  },
  bonusText: {
    color: GameColors.success,
  },
  penaltyCard: {
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
  penaltyText: {
    color: GameColors.textSecondary,
  },
  buttonContainer: {
    width: "100%",
    marginTop: "auto",
    paddingTop: Spacing.xl,
  },
});
