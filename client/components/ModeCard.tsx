import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { GameColors, BorderRadius, Spacing } from "@/constants/theme";

interface ModeCardProps {
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
  energyThreshold: 0.001,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ModeCard({ title, description, selected, onPress }: ModeCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        {
          backgroundColor: selected ? GameColors.primary : GameColors.surface,
          borderColor: selected ? GameColors.primary : GameColors.surfaceVariant,
        },
        animatedStyle,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText
            type="h4"
            style={{ color: selected ? GameColors.textPrimary : GameColors.textPrimary }}
          >
            {title}
          </ThemedText>
          <View
            style={[
              styles.radio,
              {
                borderColor: selected ? GameColors.textPrimary : GameColors.textSecondary,
                backgroundColor: selected ? GameColors.textPrimary : "transparent",
              },
            ]}
          >
            {selected ? (
              <Feather name="check" size={16} color={GameColors.primary} />
            ) : null}
          </View>
        </View>
        <ThemedText
          type="small"
          style={{
            color: selected ? GameColors.textPrimary : GameColors.textSecondary,
            opacity: selected ? 0.9 : 0.7,
          }}
        >
          {description}
        </ThemedText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    padding: Spacing.xl,
  },
  content: {
    gap: Spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
