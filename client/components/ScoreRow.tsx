import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { GameColors, BorderRadius, Spacing } from "@/constants/theme";

interface ScoreRowProps {
  rank: number;
  name: string;
  roundScore: number;
  totalScore: number;
  isImpostor: boolean;
  index: number;
}

export function ScoreRow({
  rank,
  name,
  roundScore,
  totalScore,
  isImpostor,
  index,
}: ScoreRowProps) {
  const getRankColor = () => {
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

  const getRankIcon = () => {
    if (rank <= 3) {
      return "award";
    }
    return null;
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(300).delay(index * 100)}
      style={[
        styles.row,
        rank === 1 && styles.firstPlace,
      ]}
    >
      <View style={styles.rankContainer}>
        {getRankIcon() ? (
          <Feather name={getRankIcon() as any} size={24} color={getRankColor()} />
        ) : (
          <ThemedText type="body" style={[styles.rank, { color: getRankColor() }]}>
            {rank}
          </ThemedText>
        )}
      </View>
      <View style={styles.nameContainer}>
        <ThemedText type="body" style={styles.name}>
          {name}
        </ThemedText>
        {isImpostor ? (
          <View style={styles.impostorBadge}>
            <ThemedText type="small" style={styles.impostorText}>
              IMPOSTOR
            </ThemedText>
          </View>
        ) : null}
      </View>
      <View style={styles.scoresContainer}>
        <ThemedText type="small" style={styles.roundScore}>
          +{roundScore}
        </ThemedText>
        <ThemedText type="h4" style={styles.totalScore}>
          {totalScore}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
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
    gap: Spacing.xs,
  },
  name: {
    color: GameColors.textPrimary,
    fontWeight: "600",
  },
  impostorBadge: {
    backgroundColor: GameColors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
    alignSelf: "flex-start",
  },
  impostorText: {
    color: GameColors.textPrimary,
    fontWeight: "700",
    fontSize: 10,
  },
  scoresContainer: {
    alignItems: "flex-end",
    gap: 2,
  },
  roundScore: {
    color: GameColors.success,
    fontWeight: "600",
  },
  totalScore: {
    color: GameColors.textPrimary,
  },
});
