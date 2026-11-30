import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../src/store";
import { colors } from "../src/theme";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text, fontWeight: "700" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="detail/[id]" options={{ title: "Detail Diary" }} />
        <Stack.Screen name="edit/[id]" options={{ title: "Edit Diary" }} />
      </Stack>
    </Provider>
  );
}
