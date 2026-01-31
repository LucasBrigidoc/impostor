import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
  FadeIn,
  FadeOut,
  Layout,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameColors, BorderRadius, Spacing } from "@/constants/theme";

interface PlayerListItemProps {
  name: string;
  index: number;
  onRemove: () => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
  energyThreshold: 0.001,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PlayerListItem({ name, index, onRemove }: PlayerListItemProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onRemove();
  };

  return (
    <Animated.View
      entering={FadeIn.duration(200).delay(index * 50)}
      exiting={FadeOut.duration(150)}
      layout={Layout.springify()}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.avatar}>
          <ThemedText type="body" style={styles.avatarText}>
            {name.charAt(0).toUpperCase()}
          </ThemedText>
        </View>
        <ThemedText type="body" style={styles.name}>
          {name}
        </ThemedText>
      </View>
      <AnimatedPressable
        onPress={handleRemove}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.removeButton, animatedStyle]}
      >
        <Feather name="x" size={20} color={GameColors.textSecondary} />
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: GameColors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontWeight: "700",
    color: GameColors.textPrimary,
  },
  name: {
    color: GameColors.textPrimary,
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GameColors.surfaceVariant,
  },
});
