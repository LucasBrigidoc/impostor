import React from "react";
import { StyleSheet, View, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeInUp, FadeInDown } from "react-native-reanimated";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <LinearGradient
      colors={["#2A1A1F", GameColors.background, "#1A1A2E"]}
      style={styles.container}
    >
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["6xl"],
            paddingBottom: insets.bottom + Spacing["6xl"],
          },
        ]}
      >
        <Animated.View entering={FadeIn.duration(800)} style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Animated.View entering={FadeInUp.duration(600).delay(300)}>
            <ThemedText style={styles.title}>IMPOSTOR</ThemedText>
          </Animated.View>
          <Animated.View entering={FadeInUp.duration(600).delay(500)}>
            <ThemedText type="body" style={styles.subtitle}>
              Descubra quem é o impostor
            </ThemedText>
          </Animated.View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(600).delay(700)}
          style={styles.buttonContainer}
        >
          <GameButton
            variant="primary"
            size="large"
            onPress={() => navigation.navigate("ChooseCategory")}
            style={styles.mainButton}
          >
            Começar Jogo
          </GameButton>

          <View style={styles.secondaryButtons}>
            <GameButton
              variant="secondary"
              onPress={() => navigation.navigate("Ranking")}
              style={styles.secondaryButton}
            >
              Ranking
            </GameButton>
            <GameButton
              variant="secondary"
              onPress={() => navigation.navigate("Settings")}
              style={styles.secondaryButton}
            >
              Configurações
            </GameButton>
          </View>
        </Animated.View>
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
    paddingHorizontal: Spacing["2xl"],
    justifyContent: "space-between",
  },
  logoContainer: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: Spacing["2xl"],
  },
  title: {
    fontSize: 48,
    fontWeight: "800",
    color: GameColors.primary,
    letterSpacing: 4,
    textAlign: "center",
  },
  subtitle: {
    color: GameColors.textSecondary,
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  buttonContainer: {
    gap: Spacing.lg,
  },
  mainButton: {
    width: "100%",
  },
  secondaryButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  secondaryButton: {
    flex: 1,
  },
});
