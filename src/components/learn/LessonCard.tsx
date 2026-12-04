import { Image, Text, TouchableOpacity, View } from "react-native";

import { images } from "@/constants/images";
import type { LessonStatus } from "@/data/progress";
import type { LessonImage } from "@/types/learning";

type LessonCardProps = {
  lessonNumber: number;
  title: string;
  status: LessonStatus;
  image: LessonImage;
  /** e.g. "5 min • 20 XP", shown for lessons that haven't been started */
  meta: string;
  onPress: () => void;
};

export function LessonCard({
  lessonNumber,
  title,
  status,
  image,
  meta,
  onPress,
}: LessonCardProps) {
  const isInProgress = status === "in-progress";
  const isCompleted = status === "completed";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${lessonNumber}, ${title}`}
      className={`min-h-[84px] flex-row items-center rounded-2xl border px-5 py-3.5 ${
        isInProgress
          ? "border-lingua-purple bg-lingua-purple/5"
          : "border-border bg-background"
      }`}
    >
      <View className="flex-1 pr-3">
        <Text className="font-poppins text-[14px] leading-[20px] text-ink-muted">
          Lesson {lessonNumber}
        </Text>
        <Text
          className="mt-0.5 font-poppins-medium text-[16px] leading-[24px] text-ink"
          numberOfLines={1}
        >
          {title}
        </Text>
        {isInProgress && (
          <Text className="mt-0.5 font-poppins-medium text-[13px] leading-[20px] text-lingua-deep-purple">
            In progress
          </Text>
        )}
        {status === "not-started" && (
          <Text className="mt-0.5 font-poppins text-[13px] leading-[20px] text-ink-muted">
            {meta}
          </Text>
        )}
      </View>

      {isCompleted ? (
        <View className="size-8 items-center justify-center rounded-full bg-success">
          <View className="-mt-0.5 h-3 w-[6px] rotate-45 border-b-2 border-r-2 border-white" />
        </View>
      ) : (
        <Image
          source={images[image]}
          className="size-12"
          resizeMode="contain"
        />
      )}
    </TouchableOpacity>
  );
}
