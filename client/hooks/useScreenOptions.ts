import { Platform } from "react-native";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { isLiquidGlassAvailable } from "expo-glass-effect";

import { GameColors } from "@/constants/theme";

interface UseScreenOptionsParams {
  transparent?: boolean;
}

export function useScreenOptions({
  transparent = true,
}: UseScreenOptionsParams = {}): NativeStackNavigationOptions {
  return {
    headerTitleAlign: "center",
    headerTransparent: transparent,
    headerBlurEffect: "dark",
    headerTintColor: GameColors.textPrimary,
    headerStyle: {
      backgroundColor: Platform.select({
        ios: undefined,
        android: GameColors.background,
        web: GameColors.background,
      }),
    },
    headerTitleStyle: {
      fontFamily: "Montserrat_600SemiBold",
      fontWeight: "600",
      color: GameColors.textPrimary,
    },
    gestureEnabled: true,
    gestureDirection: "horizontal",
    fullScreenGestureEnabled: isLiquidGlassAvailable() ? false : true,
    contentStyle: {
      backgroundColor: GameColors.background,
    },
  };
}
