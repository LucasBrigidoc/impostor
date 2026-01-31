import React, { useEffect } from "react";
import { StyleSheet, View, FlatList, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";

export default function RankingScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { rankings, loadRankings } = useGame();

  useEffect(() => {
    loadRankings();
  }, []);

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return GameColors.accent;
      case 2:
        return "#C0C0C0";
      case 3:
        return "#CD7F32";
      default:
        return GameColors.textSecondary;
    }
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
      {rankings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image
            source={require("../../assets/images/empty-ranking.png")}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <ThemedText type="h4" style={styles.emptyTitle}>
            Nenhum ranking ainda
          </ThemedText>
          <ThemedText type="body" style={styles.emptyText}>
            Jogue algumas partidas para ver o ranking global
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={rankings}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.duration(300).delay(index * 50)}
              style={[
                styles.row,
                index === 0 && styles.firstPlace,
              ]}
            >
              <View style={styles.rankContainer}>
                {index < 3 ? (
                  <Feather name="award" size={24} color={getRankColor(index + 1)} />
                ) : (
                  <ThemedText type="body" style={[styles.rank, { color: getRankColor(index + 1) }]}>
                    {index + 1}
                  </ThemedText>
                )}
              </View>
              <View style={styles.nameContainer}>
                <ThemedText type="body" style={styles.name}>
                  {item.name}
                </ThemedText>
                <ThemedText type="small" style={styles.gamesPlayed}>
                  {item.gamesPlayed} partida{item.gamesPlayed !== 1 ? "s" : ""}
                </ThemedText>
              </View>
              <ThemedText type="h4" style={styles.score}>
                {item.totalScore}
              </ThemedText>
            </Animated.View>
          )}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
        />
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing["3xl"],
  },
  emptyImage: {
    width: 120,
    height: 120,
    opacity: 0.6,
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    color: GameColors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  emptyText: {
    color: GameColors.textSecondary,
    textAlign: "center",
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  firstPlace: {
    backgroundColor: GameColors.surfaceVariant,
    borderWidth: 2,
    borderColor: GameColors.accent,
  },
  rankContainer: {
    width: 40,
    alignItems: "center",
  },
  rank: {
    fontWeight: "700",
    fontSize: 18,
  },
  nameContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  name: {
    color: GameColors.textPrimary,
    fontWeight: "600",
  },
  gamesPlayed: {
    color: GameColors.textSecondary,
    marginTop: 2,
  },
  score: {
    color: GameColors.accent,
  },
  separator: {
    height: Spacing.sm,
  },
});
