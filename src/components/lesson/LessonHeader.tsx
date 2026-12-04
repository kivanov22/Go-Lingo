import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/theme";

type LessonHeaderProps = {
  status: string;
  streak: number;
  isPreviewVisible: boolean;
  onBack: () => void;
  onTogglePreview: () => void;
};

export function LessonHeader({
  status,
  streak,
  isPreviewVisible,
  onBack,
  onTogglePreview,
}: LessonHeaderProps) {
  return (
    <View className="h-[82px] flex-row items-start pl-2.5 pr-3.5 pt-2.5">
      <TouchableOpacity
        onPress={onBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Back to lessons"
        className="mt-[19px]"
      >
        <SymbolView
          name={{ ios: "chevron.left", android: "chevron_left", web: "chevron_left" }}
          size={24}
          tintColor={colors.textPrimary}
        />
      </TouchableOpacity>

      <View className="ml-[22px] flex-1">
        <Text className="font-poppins-semibold text-[18px] leading-[28px] text-ink" numberOfLines={1}>
          AI Teacher
        </Text>
        <View className="flex-row items-center">
          <View className="size-2.5 rounded-full bg-leaf" />
          <Text className="ml-1.5 font-poppins text-[14px] leading-[22px] text-ink-muted" numberOfLines={1}>
            {status}
          </Text>
        </View>
      </View>

      <View className="mt-[13px] flex-row gap-1.5">
        <TouchableOpacity
          onPress={onTogglePreview}
          accessibilityRole="button"
          accessibilityLabel={isPreviewVisible ? "Hide your preview" : "Show your preview"}
          className="size-9 items-center justify-center rounded-full border border-border"
        >
          <HeaderIcon name={{ ios: "video", android: "videocam", web: "videocam" }} />
        </TouchableOpacity>

        <View
          accessible
          accessibilityLabel={`${streak} day streak`}
          className="size-9 items-center justify-center rounded-full border border-border"
        >
          <Text className="font-poppins-medium text-[15px] leading-[20px] text-ink">{streak}</Text>
        </View>

        <View className="size-9 items-center justify-center rounded-full border border-border">
          <HeaderIcon name={{ ios: "bell", android: "notifications", web: "notifications" }} />
        </View>
      </View>
    </View>
  );
}

function HeaderIcon({ name }: { name: SymbolViewProps["name"] }) {
  return <SymbolView name={name} size={20} tintColor={colors.textPrimary} />;
}
