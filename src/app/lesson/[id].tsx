import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { getLessonById } from "@/data/lessons";
import { colors } from "@/theme";

/** Placeholder lesson screen: shows the lesson details until the lesson player is built */
export default function LessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLessonById(id);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <TouchableOpacity
        onPress={() => router.back()}
        hitSlop={12}
        accessibilityRole="button"
        className="px-5 py-3"
      >
        <Text className="font-poppins-medium text-[16px] text-lingua-deep-purple">‹ Back</Text>
      </TouchableOpacity>

      {lesson ? (
        <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}>
          <View className="items-center rounded-3xl bg-surface py-6">
            <Image source={images[lesson.image]} className="size-32" resizeMode="contain" />
          </View>

          <Text className="mt-5 font-poppins-semibold text-[24px] leading-[32px] text-ink">
            {lesson.title}
          </Text>
          <Text className="mt-1 font-poppins text-[14px] leading-[22px] text-ink-muted">
            {lesson.description}
          </Text>
          <Text className="mt-2 font-poppins-medium text-[14px] text-lingua-deep-purple">
            {lesson.durationMinutes} min • {lesson.xpReward} XP
          </Text>

          <Text className="mt-6 font-poppins-semibold text-[16px] text-ink">Goals</Text>
          {lesson.goals.map((goal) => (
            <Text key={goal} className="mt-1 font-poppins text-[14px] leading-[22px] text-ink">
              • {goal}
            </Text>
          ))}

          <Text className="mt-6 font-poppins-semibold text-[16px] text-ink">Words</Text>
          {lesson.vocabulary.map((item) => (
            <View key={item.id} className="mt-2 flex-row justify-between rounded-2xl border border-border px-4 py-3">
              <Text className="font-poppins-medium text-[14px] text-ink">{item.word}</Text>
              <Text className="font-poppins text-[14px] text-ink-muted">{item.translation}</Text>
            </View>
          ))}
        </ScrollView>
      ) : (
        <Text className="px-5 font-poppins text-[14px] text-ink-muted">Lesson not found.</Text>
      )}
    </SafeAreaView>
  );
}
