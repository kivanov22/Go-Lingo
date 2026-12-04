import { Image, Text, View } from "react-native";

import type { Language, Lesson } from "@/types/learning";

type LessonDetailsProps = {
  lesson: Lesson;
  language: Language;
};

/** The selected lesson's content, shown below the call when scrolling down */
export function LessonDetails({ lesson, language }: LessonDetailsProps) {
  // Not every lesson has phrases, so fall back to its words
  const hasPhrases = lesson.phrases.length > 0;
  const items = hasPhrases
    ? lesson.phrases
    : lesson.vocabulary.map(({ id, word, translation, pronunciation }) => ({
        id,
        text: word,
        translation,
        pronunciation,
      }));

  return (
    <View className="px-5 pb-6 pt-5">
      <View className="flex-row items-center">
        <Image source={{ uri: language.flag }} className="h-5 w-7 rounded" />
        <Text className="ml-2 font-poppins-medium text-[13px] leading-[20px] text-ink-muted">
          {language.name} • {lesson.durationMinutes} min • {lesson.xpReward} XP
        </Text>
      </View>
      <Text className="heading-2 mt-2">{lesson.title}</Text>
      <Text className="body-medium mt-1 text-ink-muted">{lesson.description}</Text>

      <Text className="heading-4 mt-6">Goal</Text>
      {lesson.goals.map((goal) => (
        <Text key={goal} className="body-medium mt-1">
          • {goal}
        </Text>
      ))}

      <Text className="heading-4 mt-6">{hasPhrases ? "Phrases" : "Words"}</Text>
      {items.map((item) => (
        <View key={item.id} className="card mt-2">
          <Text className="font-poppins-medium text-[15px] leading-[22px] text-ink">{item.text}</Text>
          <Text className="body-small text-ink-muted">{item.translation}</Text>
          {item.pronunciation && (
            <Text className="body-small text-lingua-deep-purple">{item.pronunciation}</Text>
          )}
        </View>
      ))}

      <Text className="heading-4 mt-6">Your AI teacher</Text>
      <View className="card--surface mt-2">
        <Text className="font-poppins-medium text-[14px] leading-[22px] text-ink">
          {lesson.teacherPrompt.persona}
        </Text>
        <Text className="body-medium mt-1 text-ink-muted">“{lesson.teacherPrompt.openingLine}”</Text>
      </View>
    </View>
  );
}
