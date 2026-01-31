import React, { useState, useEffect } from "react";
import { StyleSheet, View, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  FadeIn,
  FadeInUp,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "RevealResults">;

export default function RevealResultsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { players } = useGame();
  const [phase, setPhase] = useState<"revealing" | "results">("revealing");
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>({});
  const [mostVoted, setMostVoted] = useState<typeof players>([]);
  const [impostorsDiscovered, setImpostorsDiscovered] = useState(false);

  const pulseScale = useSharedValue(1);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 500 }),
        withTiming(1, { duration: 500 })
      ),
      -1,
      true
    );

    const timer = setTimeout(() => {
      const counts: Record<string, number> = {};
      players.forEach((p) => {
        if (p.vote) {
          counts[p.vote] = (counts[p.vote] || 0) + 1;
        }
      });
      setVoteCounts(counts);

      const maxVotes = Math.max(...Object.values(counts), 0);
      const mostVotedPlayers = players.filter((p) => counts[p.id] === maxVotes);
      setMostVoted(mostVotedPlayers);

      const discovered = mostVotedPlayers.some((p) => p.isImpostor);
      setImpostorsDiscovered(discovered);

      if (discovered) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }

      setPhase("results");
    }, 2000);

    return () => clearTimeout(timer);
  }, [players]);

  const handleContinue = () => {
    if (impostorsDiscovered) {
      navigation.replace("ImpostorFinalGuess");
    } else {
      navigation.replace("RoundSummary");
    }
  };

  const impostors = players.filter((p) => p.isImpostor);

  return (
    <LinearGradient
      colors={
        impostorsDiscovered
          ? ["#2A3A1F", GameColors.background, GameColors.background]
          : ["#3A1A1F", GameColors.background, GameColors.background]
      }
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
        {phase === "revealing" ? (
          <View style={styles.revealingContainer}>
            <Animated.View style={[styles.revealingCircle, pulseStyle]}>
              <ThemedText style={styles.revealingText}>?</ThemedText>
            </Animated.View>
            <ThemedText type="h3" style={styles.revealingLabel}>
              Contando votos...
            </ThemedText>
          </View>
        ) : (
          <Animated.View
            entering={FadeIn.duration(500)}
            style={styles.resultsContainer}
          >
            <Animated.View entering={ZoomIn.duration(400)}>
              {impostorsDiscovered ? (
                <Image
                  source={require("../../assets/images/winner-confetti.png")}
                  style={styles.resultImage}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={require("../../assets/images/impostor-reveal.png")}
                  style={styles.resultImage}
                  resizeMode="contain"
                />
              )}
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(400).delay(200)}>
              <ThemedText
                style={[
                  styles.resultTitle,
                  {
                    color: impostorsDiscovered
                      ? GameColors.success
                      : GameColors.primary,
                  },
                ]}
              >
                {impostorsDiscovered
                  ? "Impostor Descoberto!"
                  : "Impostor Escapou!"}
              </ThemedText>
            </Animated.View>

            <Animated.View
              entering={FadeInUp.duration(400).delay(400)}
              style={styles.votedContainer}
            >
              <ThemedText type="body" style={styles.votedLabel}>
                Mais votado{mostVoted.length > 1 ? "s" : ""}:
              </ThemedText>
              {mostVoted.map((p) => (
                <View
                  key={p.id}
                  style={[
                    styles.votedCard,
                    p.isImpostor && styles.impostorCard,
                  ]}
                >
                  <ThemedText type="h4" style={styles.votedName}>
                    {p.name}
                  </ThemedText>
                  <ThemedText type="small" style={styles.voteCount}>
                    {voteCounts[p.id]} voto{voteCounts[p.id] !== 1 ? "s" : ""}
                  </ThemedText>
                  {p.isImpostor ? (
                    <View style={styles.impostorBadge}>
                      <ThemedText type="small" style={styles.impostorBadgeText}>
                        IMPOSTOR
                      </ThemedText>
                    </View>
                  ) : null}
                </View>
              ))}
            </Animated.View>

            {!impostorsDiscovered ? (
              <Animated.View
                entering={FadeInUp.duration(400).delay(600)}
                style={styles.impostorReveal}
              >
                <ThemedText type="body" style={styles.impostorRevealLabel}>
                  O{impostors.length > 1 ? "s" : ""} impostor
                  {impostors.length > 1 ? "es" : ""} era
                  {impostors.length > 1 ? "m" : ""}:
                </ThemedText>
                {impostors.map((imp) => (
                  <ThemedText
                    key={imp.id}
                    type="h3"
                    style={styles.impostorName}
                  >
                    {imp.name}
                  </ThemedText>
                ))}
              </Animated.View>
            ) : null}

            <View style={styles.buttonContainer}>
              <GameButton variant="primary" size="large" onPress={handleContinue}>
                Continuar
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
  revealingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  revealingCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: GameColors.surface,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: GameColors.primary,
  },
  revealingText: {
    fontSize: 48,
    fontWeight: "800",
    color: GameColors.primary,
  },
  revealingLabel: {
    color: GameColors.textPrimary,
    marginTop: Spacing["2xl"],
  },
  resultsContainer: {
    flex: 1,
    alignItems: "center",
  },
  resultImage: {
    width: 100,
    height: 100,
    marginBottom: Spacing.xl,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  votedContainer: {
    width: "100%",
    alignItems: "center",
  },
  votedLabel: {
    color: GameColors.textSecondary,
    marginBottom: Spacing.md,
  },
  votedCard: {
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    width: "100%",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  impostorCard: {
    borderWidth: 2,
    borderColor: GameColors.primary,
  },
  votedName: {
    color: GameColors.textPrimary,
  },
  voteCount: {
    color: GameColors.textSecondary,
    marginTop: Spacing.xs,
  },
  impostorBadge: {
    backgroundColor: GameColors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.sm,
  },
  impostorBadgeText: {
    color: GameColors.textPrimary,
    fontWeight: "700",
  },
  impostorReveal: {
    marginTop: Spacing.xl,
    alignItems: "center",
  },
  impostorRevealLabel: {
    color: GameColors.textSecondary,
  },
  impostorName: {
    color: GameColors.primary,
    marginTop: Spacing.sm,
  },
  buttonContainer: {
    width: "100%",
    marginTop: "auto",
    paddingTop: Spacing.xl,
  },
});
