import { StyleSheet, Text, View } from "react-native";

import type { LessonFeedback } from "@/data/progress";

const RATING_COLORS: Record<LessonFeedback["rating"], string> = {
  Excellent: "text-leaf",
  Great: "text-info",
  Good: "text-lingua-deep-purple",
};

export function FeedbackCard({ items }: { items: LessonFeedback[] }) {
  return (
    <View className="mx-[15px] flex-row rounded-[22px] bg-background py-[22px]" style={styles.shadow}>
      {items.map((item, index) => (
        <View
          key={item.label}
          accessible
          // The middle column is wider to fit "Pronunciation"
          className={`${index === 1 ? "flex-[1.3]" : "flex-1"} ${
            index > 0 ? "border-l border-border" : ""
          } pl-5`}
        >
          <Text className="font-poppins-medium text-[13px] leading-[20px] text-ink" numberOfLines={1}>
            {item.label}
          </Text>
          <Text className={`mt-3 font-poppins-medium text-[13px] leading-[20px] ${RATING_COLORS[item.rating]}`}>
            {item.rating}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    boxShadow: "0px 6px 20px rgba(13, 19, 43, 0.08)",
  },
});
