import { useColorScheme } from "react-native";
import { buildTheme, type Theme } from "@/theme";

const themes = {
  light: buildTheme("light"),
  dark: buildTheme("dark"),
};

export function useTheme(): Theme {
  const mode = useColorScheme() ?? "light";
  return themes[mode];
}
