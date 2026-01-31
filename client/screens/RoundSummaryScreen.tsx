import React, { useEffect, useRef } from "react";
import { StyleSheet, View, FlatList, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ScoreRow } from "@/components/ScoreRow";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "RoundSummary">;

export default function RoundSummaryScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const {
    players,
    secretWord,
    nextRound,
    endGame,
    calculateScores,
    impostorsDiscovered,
  } = useGame();
  
  const hasCalculatedScores = useRef(false);

  useEffect(() => {
    if (!hasCalculatedScores.current) {
      if (!impostorsDiscovered) {
        calculateScores();
      }
      hasCalculatedScores.current = true;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, []);

  const sortedPlayers = [...players].sort((a, b) => b.totalScore - a.totalScore);

  const handleNextRound = () => {
    nextRound();
    navigation.reset({
      index: 0,
      routes: [{ name: "RevealRole" }],
    });
  };

  const handleEndGame = () => {
    endGame();
    navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  };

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
      <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
        <Image
          source={require("../../assets/images/winner-confetti.png")}
          style={styles.confettiImage}
          resizeMode="contain"
        />
        <ThemedText type="h2" style={styles.title}>
          Fim da Rodada!
        </ThemedText>
        <ThemedText type="body" style={styles.subtitle}>
          A palavra era: <ThemedText style={styles.secretWord}>{secretWord}</ThemedText>
        </ThemedText>
      </Animated.View>

      <FlatList
        data={sortedPlayers}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ScoreRow
            rank={index + 1}
            name={item.name}
            roundScore={item.roundScore}
            totalScore={item.totalScore}
            isImpostor={item.isImpostor}
            index={index}
          />
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.buttonContainer}>
        <GameButton variant="primary" size="large" onPress={handleNextRound}>
          Próxima Rodada
        </GameButton>
        <GameButton variant="outline" onPress={handleEndGame} style={styles.endButton}>
          Encerrar Jogo
        </GameButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GameColors.background,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  confettiImage: {
    width: 80,
    height: 80,
    marginBottom: Spacing.md,
  },
  title: {
    color: GameColors.accent,
    textAlign: "center",
  },
  subtitle: {
    color: GameColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.sm,
  },
  secretWord: {
    color: GameColors.success,
    fontWeight: "700",
  },
  listContent: {
    flexGrow: 1,
  },
  separator: {
    height: Spacing.sm,
  },
  buttonContainer: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  endButton: {
    marginTop: 0,
  },
});
