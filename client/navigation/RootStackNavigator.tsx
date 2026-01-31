import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "@/screens/HomeScreen";
import ChooseCategoryScreen from "@/screens/ChooseCategoryScreen";
import ChooseModeScreen from "@/screens/ChooseModeScreen";
import AddPlayersScreen from "@/screens/AddPlayersScreen";
import RevealRoleScreen from "@/screens/RevealRoleScreen";
import QuestionRoundScreen from "@/screens/QuestionRoundScreen";
import VotingRoundScreen from "@/screens/VotingRoundScreen";
import RevealResultsScreen from "@/screens/RevealResultsScreen";
import ImpostorFinalGuessScreen from "@/screens/ImpostorFinalGuessScreen";
import RoundSummaryScreen from "@/screens/RoundSummaryScreen";
import RankingScreen from "@/screens/RankingScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { GameColors } from "@/constants/theme";

export type RootStackParamList = {
  Home: undefined;
  ChooseCategory: undefined;
  ChooseMode: undefined;
  AddPlayers: undefined;
  RevealRole: undefined;
  QuestionRound: undefined;
  VotingRound: undefined;
  RevealResults: undefined;
  ImpostorFinalGuess: undefined;
  RoundSummary: undefined;
  Ranking: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator
      screenOptions={{
        ...screenOptions,
        headerTintColor: GameColors.textPrimary,
        contentStyle: { backgroundColor: GameColors.background },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChooseCategory"
        component={ChooseCategoryScreen}
        options={{ headerTitle: "Escolha a Categoria" }}
      />
      <Stack.Screen
        name="ChooseMode"
        component={ChooseModeScreen}
        options={{ headerTitle: "Modo de Jogo" }}
      />
      <Stack.Screen
        name="AddPlayers"
        component={AddPlayersScreen}
        options={{ headerTitle: "Adicionar Jogadores" }}
      />
      <Stack.Screen
        name="RevealRole"
        component={RevealRoleScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="QuestionRound"
        component={QuestionRoundScreen}
        options={{
          headerTitle: "Rodada de Perguntas",
          gestureEnabled: false,
          headerBackVisible: false,
        }}
      />
      <Stack.Screen
        name="VotingRound"
        component={VotingRoundScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="RevealResults"
        component={RevealResultsScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="ImpostorFinalGuess"
        component={ImpostorFinalGuessScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="RoundSummary"
        component={RoundSummaryScreen}
        options={{
          headerTitle: "Fim da Rodada",
          gestureEnabled: false,
          headerBackVisible: false,
        }}
      />
      <Stack.Screen
        name="Ranking"
        component={RankingScreen}
        options={{ headerTitle: "Ranking" }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerTitle: "Configurações" }}
      />
    </Stack.Navigator>
  );
}
