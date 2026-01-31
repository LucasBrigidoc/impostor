import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeInDown } from "react-native-reanimated";

import { CategoryCard } from "@/components/CategoryCard";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { CATEGORIES } from "@/data/gameData";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ChooseCategory">;

export default function ChooseCategoryScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const { category, setCategory } = useGame();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {CATEGORIES.map((cat, index) => (
            <Animated.View
              key={cat.id}
              entering={FadeInDown.duration(300).delay(index * 50)}
              style={styles.cardWrapper}
            >
              <CategoryCard
                name={cat.name}
                icon={cat.icon}
                selected={category === cat.id}
                onPress={() => setCategory(cat.id)}
              />
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomContainer,
          { paddingBottom: insets.bottom + Spacing.lg },
        ]}
      >
        <GameButton
          variant="primary"
          size="large"
          disabled={!category}
          onPress={() => navigation.navigate("ChooseMode")}
        >
          Continuar
        </GameButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GameColors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  cardWrapper: {
    width: "48%",
    flexGrow: 1,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    backgroundColor: GameColors.background,
  },
});
