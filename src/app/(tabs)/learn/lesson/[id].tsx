import { useUser } from "@clerk/expo";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useRef, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CallControls } from "@/components/lesson/CallControls";
import { FeedbackCard } from "@/components/lesson/FeedbackCard";
import { LessonDetails } from "@/components/lesson/LessonDetails";
import { LessonHeader } from "@/components/lesson/LessonHeader";
import { SpeechBubble } from "@/components/lesson/SpeechBubble";
import { images } from "@/constants/images";
import { getLanguage } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { mockLessonFeedback, mockProgress } from "@/data/progress";
import { colors } from "@/theme";

/** Below this height the call screen scrolls instead of squashing the teacher */
const MIN_STAGE_HEIGHT = 560;

/** Audio lesson with the AI teacher. UI only for now: no real call is made yet. */
export default function LessonScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useUser();
  const scrollRef = useRef<ScrollView>(null);

  const [viewportHeight, setViewportHeight] = useState(0);
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [areSubtitlesOn, setAreSubtitlesOn] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);

  const lesson = getLessonById(id);
  const language = lesson ? getLanguage(lesson.languageCode) : undefined;

  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/learn"));
  const togglePreview = () => setIsPreviewVisible((value) => !value);

  if (!lesson || !language) {
    return (
      <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
        <TouchableOpacity onPress={goBack} accessibilityRole="button" className="px-5 py-3">
          <Text className="font-poppins-medium text-[16px] text-lingua-deep-purple">‹ Back</Text>
        </TouchableOpacity>
        <Text className="body-medium px-5 text-ink-muted">Lesson not found.</Text>
      </SafeAreaView>
    );
  }

  // The teacher opens the lesson, then goes through its phrases (or words)
  const teacherLines: { text: string; translation?: string }[] = [
    { text: lesson.teacherPrompt.openingLine },
    ...(lesson.phrases.length > 0
      ? lesson.phrases
      : lesson.vocabulary.map((item) => ({ text: item.word, translation: item.translation }))),
  ];
  const line = teacherLines[lineIndex % teacherLines.length];

  const stageHeight = Math.max(viewportHeight, MIN_STAGE_HEIGHT);

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <LessonHeader
        status={isMicOn ? "Online" : "Online • Mic off"}
        streak={mockProgress.streak}
        isPreviewVisible={isPreviewVisible}
        onBack={goBack}
        onTogglePreview={togglePreview}
      />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        onLayout={(event) => setViewportHeight(event.nativeEvent.layout.height)}
      >
        {/* The call fills the visible area; lesson details sit below it */}
        <View className="mx-1 overflow-hidden rounded-t-[22px] bg-surface" style={{ height: stageHeight }}>
          <Image source={images.teacherRoom} className="absolute inset-0 h-full w-full" blurRadius={4} />
          <View className="absolute inset-x-0 bottom-0 h-[460px]" style={styles.fade} />

          <View className="flex-1">
            <View className="absolute -bottom-[34%] -left-[16%] -right-[2%] -top-[12%]">
              <Image source={images.mascotWelcome} className="h-full w-full" resizeMode="contain" />
            </View>

            {isPreviewVisible && (
              <View className="absolute right-3.5 top-3.5 h-[154px] w-[101px] overflow-hidden rounded-[18px] border-2 border-white bg-surface">
                <Image
                  source={user?.hasImage ? { uri: user.imageUrl } : images.learner}
                  className="h-full w-full"
                  accessibilityLabel="Your preview"
                />
              </View>
            )}
          </View>

          <SpeechBubble
            text={line.text}
            translation={areSubtitlesOn ? line.translation : undefined}
            onPress={() => setLineIndex((index) => index + 1)}
          />

          <View className="mt-8">
            <CallControls
              isPreviewVisible={isPreviewVisible}
              isMicOn={isMicOn}
              areSubtitlesOn={areSubtitlesOn}
              onTogglePreview={togglePreview}
              onToggleMic={() => setIsMicOn((value) => !value)}
              onToggleSubtitles={() => setAreSubtitlesOn((value) => !value)}
              onEndCall={goBack}
            />
          </View>

          <View className="mt-5">
            <FeedbackCard items={mockLessonFeedback} />
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => scrollRef.current?.scrollTo({ y: stageHeight, animated: true })}
            accessibilityRole="button"
            accessibilityHint="Scrolls to the lesson details"
            className="h-14 flex-row items-center justify-center px-5"
          >
            <Text className="mr-1 shrink font-poppins-medium text-[13px] leading-[20px] text-ink-muted" numberOfLines={1}>
              {language.name} • {lesson.title}
            </Text>
            <SymbolView
              name={{ ios: "chevron.down", android: "keyboard_arrow_down", web: "keyboard_arrow_down" }}
              size={16}
              tintColor={colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <LessonDetails lesson={lesson} language={language} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Fades the room photo into the grey area behind the controls
  fade: {
    experimental_backgroundImage:
      "linear-gradient(180deg, rgba(120, 117, 122, 0) 0%, rgba(130, 127, 132, 0.8) 38%, rgba(150, 148, 154, 0.95) 56%, #f6f7fb 100%)",
  },
});
