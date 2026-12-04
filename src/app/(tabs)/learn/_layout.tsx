import { Stack } from "expo-router";

import { colors } from "@/theme";

// A stack inside the Learn tab, so the tab bar stays visible on the lesson screen
export default function LearnLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="lesson/[id]" />
    </Stack>
  );
}
