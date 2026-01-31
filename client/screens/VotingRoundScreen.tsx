import React, { useState } from "react";
import { StyleSheet, View, FlatList, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { VoteOption } from "@/components/VoteOption";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "VotingRound">;

export default function VotingRoundScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { players, playerOrder, submitVote } = useGame();

  const [currentVoterIndex, setCurrentVoterIndex] = useState(0);
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const [showVoteScreen, setShowVoteScreen] = useState(false);

  const currentOrderIndex = playerOrder[currentVoterIndex];
  const currentVoter = players[currentOrderIndex];
  const isLastVoter = currentVoterIndex === players.length - 1;

  const votablePlayersData = players.filter((p) => p.id !== currentVoter?.id);

  const handleShowVote = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowVoteScreen(true);
  };

  const handleConfirmVote = () => {
    if (!selectedVote || !currentVoter) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    submitVote(currentVoter.id, selectedVote);

    if (isLastVoter) {
      navigation.replace("RevealResults");
    } else {
      setCurrentVoterIndex(currentVoterIndex + 1);
      setSelectedVote(null);
      setShowVoteScreen(false);
    }
  };

  if (!currentVoter) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + Spacing["4xl"],
          paddingBottom: insets.bottom + Spacing["2xl"],
        },
      ]}
    >
      {!showVoteScreen ? (
        <Pressable style={styles.passContainer} onPress={handleShowVote}>
          <Animated.View
            entering={FadeIn.duration(300)}
            style={styles.centerContent}
          >
            <ThemedText type="body" style={styles.passLabel}>
              Passe o celular para
            </ThemedText>
            <ThemedText style={styles.playerName}>{currentVoter.name}</ThemedText>
            <ThemedText type="body" style={styles.voteLabel}>
              votar
            </ThemedText>
            <ThemedText type="small" style={styles.tapText}>
              Toque para votar
            </ThemedText>
          </Animated.View>
        </Pressable>
      ) : (
        <Animated.View entering={FadeInUp.duration(300)} style={styles.voteContainer}>
          <ThemedText type="h3" style={styles.voteTitle}>
            Quem é o Impostor?
          </ThemedText>
          <ThemedText type="body" style={styles.voteSubtitle}>
            {currentVoter.name}, escolha quem você acha que é o impostor
          </ThemedText>

          <FlatList
            data={votablePlayersData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <VoteOption
                name={item.name}
                selected={selectedVote === item.id}
                onPress={() => setSelectedVote(item.id)}
              />
            )}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
          />

          <GameButton
            variant="primary"
            size="large"
            disabled={!selectedVote}
            onPress={handleConfirmVote}
          >
            Confirmar Voto
          </GameButton>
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
  centerContent: {
    alignItems: "center",
  },
  passLabel: {
    color: GameColors.textSecondary,
  },
  playerName: {
    fontSize: 42,
    fontWeight: "800",
    color: GameColors.textPrimary,
    textAlign: "center",
    marginTop: Spacing.sm,
  },
  voteLabel: {
    color: GameColors.primary,
    fontWeight: "600",
    marginTop: Spacing.sm,
  },
  tapText: {
    color: GameColors.textSecondary,
    marginTop: Spacing["3xl"],
    opacity: 0.7,
  },
  voteContainer: {
    flex: 1,
  },
  voteTitle: {
    color: GameColors.textPrimary,
    textAlign: "center",
  },
  voteSubtitle: {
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
});
