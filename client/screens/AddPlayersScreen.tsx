import React, { useState, useRef } from "react";
import { StyleSheet, View, TextInput, FlatList, Keyboard } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { PlayerListItem } from "@/components/PlayerListItem";
import { GameButton } from "@/components/GameButton";
import { GameColors, Spacing, BorderRadius } from "@/constants/theme";
import { useGame } from "@/context/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "AddPlayers">;

export default function AddPlayersScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NavigationProp>();
  const { players, addPlayer, removePlayer, startGame, getImpostorCount, gameMode } = useGame();
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<TextInput>(null);

  const handleAddPlayer = () => {
    const trimmedName = playerName.trim();
    if (!trimmedName) {
      setError("Digite um nome");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    const success = addPlayer(trimmedName);
    if (success) {
      setPlayerName("");
      setError("");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      inputRef.current?.focus();
    } else {
      setError("Este nome já foi adicionado");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleStartGame = () => {
    Keyboard.dismiss();
    startGame();
    navigation.navigate("RevealRole");
  };

  const impostorCount = getImpostorCount(players.length);
  const canStart = players.length >= 4;

  return (
    <View style={styles.container}>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <PlayerListItem
            name={item.name}
            index={index}
            onRemove={() => removePlayer(item.id)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + 200,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.inputContainer}>
            <View style={styles.inputRow}>
              <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder="Nome do jogador"
                placeholderTextColor={GameColors.textSecondary}
                value={playerName}
                onChangeText={(text) => {
                  setPlayerName(text);
                  setError("");
                }}
                onSubmitEditing={handleAddPlayer}
                returnKeyType="done"
                autoCapitalize="words"
              />
              <GameButton
                variant="primary"
                onPress={handleAddPlayer}
                style={styles.addButton}
              >
                Adicionar
              </GameButton>
            </View>
            {error ? (
              <Animated.View entering={FadeIn.duration(200)}>
                <ThemedText type="small" style={styles.errorText}>
                  {error}
                </ThemedText>
              </Animated.View>
            ) : null}
            <ThemedText type="small" style={styles.countText}>
              {players.length} jogador{players.length !== 1 ? "es" : ""} adicionado
              {players.length !== 1 ? "s" : ""}{" "}
              {players.length > 0 && gameMode === "multiple" ? (
                <ThemedText type="small" style={styles.impostorInfo}>
                  ({impostorCount} impostor{impostorCount !== 1 ? "es" : ""})
                </ThemedText>
              ) : null}
            </ThemedText>
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <ThemedText type="body" style={styles.emptyText}>
              Adicione pelo menos 4 jogadores para começar
            </ThemedText>
          </View>
        }
      />

      <View
        style={[
          styles.bottomContainer,
          { paddingBottom: insets.bottom + Spacing.lg },
        ]}
      >
        <GameButton
          variant="primary"
          size="large"
          disabled={!canStart}
          onPress={handleStartGame}
        >
          {canStart
            ? "Iniciar Partida"
            : `Faltam ${4 - players.length} jogador${4 - players.length !== 1 ? "es" : ""}`}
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
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  inputContainer: {
    marginBottom: Spacing.xl,
  },
  inputRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  input: {
    flex: 1,
    height: Spacing.buttonHeight,
    backgroundColor: GameColors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    color: GameColors.textPrimary,
    fontSize: 16,
  },
  addButton: {
    paddingHorizontal: Spacing.xl,
  },
  errorText: {
    color: GameColors.primary,
    marginTop: Spacing.sm,
  },
  countText: {
    color: GameColors.textSecondary,
    marginTop: Spacing.md,
    textAlign: "center",
  },
  impostorInfo: {
    color: GameColors.primary,
  },
  separator: {
    height: Spacing.sm,
  },
  emptyContainer: {
    padding: Spacing["3xl"],
    alignItems: "center",
  },
  emptyText: {
    color: GameColors.textSecondary,
    textAlign: "center",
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
