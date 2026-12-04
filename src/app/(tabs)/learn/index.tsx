import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LessonCard } from "@/components/learn/LessonCard";
import { UnitBanner } from "@/components/learn/UnitBanner";
import { images } from "@/constants/images";
import { getLanguage } from "@/data/languages";
import { getLessonsByUnit } from "@/data/lessons";
import { getMockLessonStatus } from "@/data/progress";
import { getUnitsByLanguage } from "@/data/units";
import { useLanguageStore } from "@/store/language-store";
import { colors } from "@/theme";

type Tab = "lessons" | "practice";

export default function LearnScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("lessons");
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const language = selectedLanguage ? getLanguage(selectedLanguage) : undefined;

  // The route guard only shows the tabs once a language is selected
  if (!language) return null;

  const unit = getUnitsByLanguage(language.code)[0];
  if (!unit) return null;

  const lessons = getLessonsByUnit(unit.id);
  const completedCount = lessons.filter(
    (_, index) => getMockLessonStatus(index) === "completed",
  ).length;

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="flex-row items-center px-5 pb-4 pt-3">
          <TouchableOpacity
            onPress={() => router.navigate("/")}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Back to home"
          >
            <SymbolView
              name={{ ios: "chevron.left", android: "chevron_left", web: "chevron_left" }}
              size={24}
              tintColor={colors.textPrimary}
            />
          </TouchableOpacity>

          <View className="ml-5 flex-1">
            <Text className="font-poppins-semibold text-[20px] leading-[28px] text-ink" numberOfLines={1}>
              {unit.title}
            </Text>
            <Text className="font-poppins text-[14px] leading-[20px] text-ink-muted">
              {language.name} • Unit {unit.order} • {completedCount} / {lessons.length} lessons
            </Text>
          </View>

          <SymbolView
            name={{ ios: "bookmark.fill", android: "bookmark", web: "bookmark" }}
            size={26}
            tintColor={colors.warning}
          />
        </View>

        <UnitBanner />

        {/* Overlaps the bottom of the banner */}
        <View className="-mt-8 flex-row rounded-t-[24px] bg-background/90">
          <TabButton label="Lessons" isActive={tab === "lessons"} onPress={() => setTab("lessons")} />
          <TabButton label="Practice" isActive={tab === "practice"} onPress={() => setTab("practice")} />
        </View>

        {tab === "lessons" ? (
          <View className="mt-3 gap-3 px-5">
            {lessons.map((lesson, index) => (
              <LessonCard
                key={lesson.id}
                lessonNumber={index + 1}
                title={lesson.title}
                status={getMockLessonStatus(index)}
                image={lesson.image}
                meta={`${lesson.durationMinutes} min • ${lesson.xpReward} XP`}
                onPress={() => router.push({ pathname: "/learn/lesson/[id]", params: { id: lesson.id } })}
              />
            ))}
          </View>
        ) : (
          <View className="mx-5 mt-6 items-center rounded-2xl bg-surface px-6 py-10">
            <Image source={images.treasure} className="size-20" resizeMode="contain" />
            <Text className="mt-3 font-poppins-semibold text-[16px] text-ink">Practice is coming soon</Text>
            <Text className="mt-1 text-center font-poppins text-[14px] leading-[20px] text-ink-muted">
              Review the words you learned in each lesson here.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

type TabButtonProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

function TabButton({ label, isActive, onPress }: TabButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      className={`h-[52px] flex-1 items-center justify-center rounded-t-[24px] ${
        isActive ? "border-b-2 border-lingua-deep-purple bg-background" : "bg-surface"
      }`}
    >
      <Text
        className={`font-poppins-medium text-[16px] ${
          isActive ? "text-lingua-deep-purple" : "text-ink-muted"
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
