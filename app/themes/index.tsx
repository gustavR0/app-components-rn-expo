import ThemedCard from "@/presentation/shared/ThemedCard";
import ThemedSwitch from "@/presentation/shared/ThemedSwitch";
import ThemeView from "@/presentation/shared/ThemeView";
import { useState } from "react";
import { useThemeChangerContext } from "@/presentation/context/ThemeChangerContext";

const ThemesScreen = () => {
  const { currentTheme, isSystemTheme, toggleTheme, setSystemTheme } =
    useThemeChangerContext();

  // const { colorScheme, setColorScheme } = useColorScheme();

  const [darkModSettings, setDarkModeSettings] = useState({
    darkMode: currentTheme === "dark",
    systemMode: isSystemTheme,
  });

  const { darkMode, systemMode } = darkModSettings;

  const setDarkMode = (value: boolean) => {
    toggleTheme();
    setDarkModeSettings({
      darkMode: value,
      systemMode: false,
    });
  };

  const setSystemMode = (value: boolean) => {
    if (value) {
      setSystemTheme();
    }
    
    setDarkModeSettings({
      darkMode,
      systemMode: value,
    });
  };

  return (
    <ThemeView>
      <ThemedCard className="mt-5">
        <ThemedSwitch
          className="mb-3"
          text="Dark Mode"
          value={darkMode}
          onValueChange={setDarkMode}
        />

        <ThemedSwitch
          text="System Mode"
          value={systemMode}
          onValueChange={setSystemMode}
        />
      </ThemedCard>
    </ThemeView>
  );
};
export default ThemesScreen;
