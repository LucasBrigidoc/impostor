import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeInDown } from "react-native-reanimated";

import { ModeCard } from "@/components/ModeCard";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ChooseMode">;

export default function ChooseModeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const { gameMode, setGameMode } = useGame();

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
        <Animated.View entering={FadeInDown.duration(300)}>
          <ModeCard
            title="Modo Clássico"
            description="Sempre 1 impostor, independente do número de jogadores. Perfeito para partidas rápidas e tensas."
            selected={gameMode === "classic"}
            onPress={() => setGameMode("classic")}
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(300).delay(100)}
          style={styles.cardSpacing}
        >
          <ModeCard
            title="Múltiplos Impostores"
            description="O número de impostores aumenta com o número de jogadores. 4-6 jogadores: 1, 7-9: 2, 10+: 3 impostores."
            selected={gameMode === "multiple"}
            onPress={() => setGameMode("multiple")}
          />
        </Animated.View>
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
          onPress={() => navigation.navigate("AddPlayers")}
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
  cardSpacing: {
    marginTop: Spacing.md,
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
