import { useFonts } from "expo-font";
import "react-native-reanimated";
import "./global.css";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useThemeColor } from "@/hooks/useThemeColor";
import { allRoutes } from "@/constants/Routes";
import { Stack } from "expo-router";
import { ThemeChangerProvider } from "@/presentation/context/ThemeChangerContext";

export default function RootLayout() {

  const backgroundColor = useThemeColor({}, 'background');
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor }}>
      <ThemeChangerProvider>
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            contentStyle: { backgroundColor },
            headerStyle: { backgroundColor },

          }}
        >
          <Stack.Screen 
            name="index" 
            options={{ 
              title: ''
            }}
          />
          {
            allRoutes.map((route) => (
              <Stack.Screen 
                key={route.name}
                name={route.name} 
                options={{ 
                  title: route.title,
                  headerShown: !route.title.includes('Slide'),
                }}
              />
            ))
          }
        </Stack>
      </ThemeChangerProvider>
    </GestureHandlerRootView>
  );
}
