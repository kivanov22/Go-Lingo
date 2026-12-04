import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/theme";

type SpeechBubbleProps = {
  text: string;
  /** Hidden when subtitles are turned off */
  translation?: string;
  onPress: () => void;
};

/** What the AI teacher is currently saying. Tap it to hear the next line. */
export function SpeechBubble({ text, translation, onPress }: SpeechBubbleProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint="Shows the teacher's next line"
      className="mx-[64px] min-h-[94px] flex-row items-center rounded-[18px] bg-background py-3 pl-[19px] pr-4"
      style={styles.shadow}
    >
      <View className="flex-1 pr-2">
        <Text className="font-poppins text-[16px] leading-[26px] text-ink">{text}</Text>
        {translation && (
          <Text className="mt-0.5 font-poppins text-[16px] leading-[26px] text-ink">
            {translation}
          </Text>
        )}
      </View>

      <SymbolView
        name={{ ios: "speaker.wave.2.fill", android: "volume_up", web: "volume_up" }}
        size={28}
        tintColor={colors.linguaDeepPurple}
      />

      {/* Tail: a triangle made from borders */}
      <View className="absolute -bottom-[13px] right-[25px] h-0 w-0 border-l-[17px] border-t-[14px] border-l-transparent border-t-background" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  shadow: {
    boxShadow: "0px 8px 24px rgba(13, 19, 43, 0.18)",
  },
});
