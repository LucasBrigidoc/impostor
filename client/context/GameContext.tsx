import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CATEGORIES, getRandomWord, getRandomQuestions, getWordOptions } from "@/data/gameData";

export type GameState =
  | "home"
  | "choose_category"
  | "choose_mode"
  | "add_players"
  | "assign_roles"
  | "reveal_role"
  | "question_round"
  | "voting_round"
  | "reveal_results"
  | "impostor_final_guess"
  | "round_summary"
  | "ranking"
  | "settings";

export type GameMode = "classic" | "multiple";

export interface Player {
  id: string;
  name: string;
  isImpostor: boolean;
  totalScore: number;
  roundScore: number;
  vote: string | null;
  votesReceived: number;
}

export interface RankingEntry {
  name: string;
  totalScore: number;
  gamesPlayed: number;
}

interface GameContextType {
  gameState: GameState;
  setGameState: (state: GameState) => void;
  category: string | null;
  setCategory: (category: string | null) => void;
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  players: Player[];
  addPlayer: (name: string) => boolean;
  removePlayer: (id: string) => void;
  clearPlayers: () => void;
  secretWord: string | null;
  currentPlayerIndex: number;
  setCurrentPlayerIndex: (index: number) => void;
  playerOrder: number[];
  questions: string[];
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  currentRound: number;
  totalRounds: number;
  roleRevealed: boolean;
  setRoleRevealed: (revealed: boolean) => void;
  startGame: () => void;
  submitVote: (voterId: string, votedId: string) => void;
  calculateVoteResults: () => boolean;
  mostVotedPlayers: Player[];
  impostorsDiscovered: boolean;
  setImpostorsDiscovered: (discovered: boolean) => void;
  wordOptions: string[];
  selectedWordOption: string | null;
  setSelectedWordOption: (word: string | null) => void;
  calculateScores: () => void;
  nextRound: () => void;
  endGame: () => void;
  rankings: RankingEntry[];
  loadRankings: () => Promise<void>;
  clearRankings: () => Promise<void>;
  getImpostorCount: (playerCount: number) => number;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>("home");
  const [category, setCategory] = useState<string | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>("classic");
  const [players, setPlayers] = useState<Player[]>([]);
  const [secretWord, setSecretWord] = useState<string | null>(null);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [playerOrder, setPlayerOrder] = useState<number[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalRounds] = useState(2);
  const [roleRevealed, setRoleRevealed] = useState(false);
  const [mostVotedPlayers, setMostVotedPlayers] = useState<Player[]>([]);
  const [impostorsDiscovered, setImpostorsDiscovered] = useState(false);
  const [wordOptions, setWordOptions] = useState<string[]>([]);
  const [selectedWordOption, setSelectedWordOption] = useState<string | null>(null);
  const [rankings, setRankings] = useState<RankingEntry[]>([]);

  const getImpostorCount = useCallback((playerCount: number): number => {
    if (gameMode === "classic") return 1;
    if (playerCount <= 6) return 1;
    if (playerCount <= 9) return 2;
    return 3;
  }, [gameMode]);

  const addPlayer = useCallback((name: string): boolean => {
    const trimmedName = name.trim();
    if (!trimmedName) return false;
    if (players.some((p) => p.name.toLowerCase() === trimmedName.toLowerCase())) {
      return false;
    }
    const newPlayer: Player = {
      id: Date.now().toString(),
      name: trimmedName,
      isImpostor: false,
      totalScore: 0,
      roundScore: 0,
      vote: null,
      votesReceived: 0,
    };
    setPlayers((prev) => [...prev, newPlayer]);
    return true;
  }, [players]);

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearPlayers = useCallback(() => {
    setPlayers([]);
  }, []);

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const startGame = useCallback(() => {
    if (!category || players.length < 4) return;

    const word = getRandomWord(category);
    setSecretWord(word);

    const order = shuffleArray(players.map((_, i) => i));
    setPlayerOrder(order);

    const impostorCount = getImpostorCount(players.length);
    const impostorIndices = new Set<number>();
    while (impostorIndices.size < impostorCount) {
      impostorIndices.add(Math.floor(Math.random() * players.length));
    }

    const updatedPlayers = players.map((p, i) => ({
      ...p,
      isImpostor: impostorIndices.has(i),
      roundScore: 0,
      vote: null,
      votesReceived: 0,
    }));
    setPlayers(updatedPlayers);

    const gameQuestions = getRandomQuestions(category, players.length * totalRounds);
    setQuestions(gameQuestions);

    setCurrentPlayerIndex(0);
    setCurrentQuestionIndex(0);
    setCurrentRound(1);
    setRoleRevealed(false);
    setMostVotedPlayers([]);
    setImpostorsDiscovered(false);
    setWordOptions([]);
    setSelectedWordOption(null);

    setGameState("reveal_role");
  }, [category, players, getImpostorCount, totalRounds]);

  const submitVote = useCallback((voterId: string, votedId: string) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id === voterId) {
          return { ...p, vote: votedId };
        }
        return p;
      })
    );
  }, []);

  const calculateVoteResults = useCallback((): boolean => {
    const voteCounts: Record<string, number> = {};
    players.forEach((p) => {
      if (p.vote) {
        voteCounts[p.vote] = (voteCounts[p.vote] || 0) + 1;
      }
    });

    const maxVotes = Math.max(...Object.values(voteCounts), 0);
    const mostVoted = players.filter((p) => voteCounts[p.id] === maxVotes);
    setMostVotedPlayers(mostVoted);

    const discovered = mostVoted.some((p) => p.isImpostor);
    setImpostorsDiscovered(discovered);

    const updatedPlayers = players.map((p) => ({
      ...p,
      votesReceived: voteCounts[p.id] || 0,
    }));
    setPlayers(updatedPlayers);

    if (discovered && secretWord && category) {
      const options = getWordOptions(category, secretWord);
      setWordOptions(options);
    }

    return discovered;
  }, [players, category, secretWord]);

  const calculateScores = useCallback(() => {
    const wasDiscovered = impostorsDiscovered;
    const correctWord = selectedWordOption === secretWord;

    setPlayers((prev) =>
      prev.map((p) => {
        let roundScore = 0;

        if (p.isImpostor) {
          if (!wasDiscovered) {
            roundScore = 5;
          } else if (correctWord) {
            roundScore = 3;
          } else {
            roundScore = 0;
          }
        } else {
          const votedPlayer = prev.find((vp) => vp.id === p.vote);
          if (votedPlayer?.isImpostor) {
            roundScore += 2;
          }
          if (wasDiscovered && !correctWord) {
            roundScore += 1;
          }
        }

        return {
          ...p,
          roundScore,
          totalScore: p.totalScore + roundScore,
        };
      })
    );
  }, [impostorsDiscovered, selectedWordOption, secretWord]);

  const saveRankings = useCallback(async () => {
    try {
      const existingRankings = await AsyncStorage.getItem("impostor_rankings");
      const parsed: RankingEntry[] = existingRankings ? JSON.parse(existingRankings) : [];

      players.forEach((player) => {
        const existingIndex = parsed.findIndex(
          (r) => r.name.toLowerCase() === player.name.toLowerCase()
        );
        if (existingIndex >= 0) {
          parsed[existingIndex].totalScore += player.totalScore;
          parsed[existingIndex].gamesPlayed += 1;
        } else {
          parsed.push({
            name: player.name,
            totalScore: player.totalScore,
            gamesPlayed: 1,
          });
        }
      });

      parsed.sort((a, b) => b.totalScore - a.totalScore);
      await AsyncStorage.setItem("impostor_rankings", JSON.stringify(parsed));
      setRankings(parsed);
    } catch (error) {
      console.error("Failed to save rankings:", error);
    }
  }, [players]);

  const loadRankings = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem("impostor_rankings");
      if (data) {
        setRankings(JSON.parse(data));
      }
    } catch (error) {
      console.error("Failed to load rankings:", error);
    }
  }, []);

  const clearRankings = useCallback(async () => {
    try {
      await AsyncStorage.removeItem("impostor_rankings");
      setRankings([]);
    } catch (error) {
      console.error("Failed to clear rankings:", error);
    }
  }, []);

  const nextRound = useCallback(() => {
    if (!category) return;

    const word = getRandomWord(category);
    setSecretWord(word);

    const order = shuffleArray(players.map((_, i) => i));
    setPlayerOrder(order);

    const impostorCount = getImpostorCount(players.length);
    const impostorIndices = new Set<number>();
    while (impostorIndices.size < impostorCount) {
      impostorIndices.add(Math.floor(Math.random() * players.length));
    }

    const updatedPlayers = players.map((p, i) => ({
      ...p,
      isImpostor: impostorIndices.has(i),
      roundScore: 0,
      vote: null,
      votesReceived: 0,
    }));
    setPlayers(updatedPlayers);

    const gameQuestions = getRandomQuestions(category, players.length * totalRounds);
    setQuestions(gameQuestions);

    setCurrentPlayerIndex(0);
    setCurrentQuestionIndex(0);
    setCurrentRound((prev) => prev + 1);
    setRoleRevealed(false);
    setMostVotedPlayers([]);
    setImpostorsDiscovered(false);
    setWordOptions([]);
    setSelectedWordOption(null);

    setGameState("reveal_role");
  }, [category, players, getImpostorCount, totalRounds]);

  const endGame = useCallback(async () => {
    await saveRankings();
    setPlayers([]);
    setCategory(null);
    setSecretWord(null);
    setCurrentRound(1);
    setGameState("home");
  }, [saveRankings]);

  const contextValue: GameContextType = {
    gameState,
    setGameState,
    category,
    setCategory,
    gameMode,
    setGameMode,
    players,
    addPlayer,
    removePlayer,
    clearPlayers,
    secretWord,
    currentPlayerIndex,
    setCurrentPlayerIndex,
    playerOrder,
    questions,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    currentRound,
    totalRounds,
    roleRevealed,
    setRoleRevealed,
    startGame,
    submitVote,
    calculateVoteResults,
    mostVotedPlayers,
    impostorsDiscovered,
    setImpostorsDiscovered,
    wordOptions,
    selectedWordOption,
    setSelectedWordOption,
    calculateScores,
    nextRound,
    endGame,
    rankings,
    loadRankings,
    clearRankings,
    getImpostorCount,
  };

  return (
    <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
