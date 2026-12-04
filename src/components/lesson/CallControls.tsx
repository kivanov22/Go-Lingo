import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Text, TouchableOpacity, View, type ColorValue } from "react-native";

import { colors } from "@/theme";

type CallControlsProps = {
  isPreviewVisible: boolean;
  isMicOn: boolean;
  areSubtitlesOn: boolean;
  onTogglePreview: () => void;
  onToggleMic: () => void;
  onToggleSubtitles: () => void;
  onEndCall: () => void;
};

export function CallControls({
  isPreviewVisible,
  isMicOn,
  areSubtitlesOn,
  onTogglePreview,
  onToggleMic,
  onToggleSubtitles,
  onEndCall,
}: CallControlsProps) {
  return (
    <View className="flex-row justify-between px-[22px]">
      <ControlButton
        label="Camera"
        isOn={isPreviewVisible}
        onPress={onTogglePreview}
        icon={
          isPreviewVisible
            ? { ios: "video.fill", android: "videocam", web: "videocam" }
            : { ios: "video.slash.fill", android: "videocam_off", web: "videocam_off" }
        }
      />
      <ControlButton
        label="Mic"
        isOn={isMicOn}
        onPress={onToggleMic}
        icon={
          isMicOn
            ? { ios: "mic.fill", android: "mic", web: "mic" }
            : { ios: "mic.slash.fill", android: "mic_off", web: "mic_off" }
        }
      />
      <ControlButton
        label="Subtitles"
        isOn={areSubtitlesOn}
        onPress={onToggleSubtitles}
        icon={{ ios: "translate", android: "translate", web: "translate" }}
      />
      <ControlButton
        label="End Call"
        variant="danger"
        onPress={onEndCall}
        icon={{ ios: "phone.down.fill", android: "call_end", web: "call_end" }}
      />
    </View>
  );
}

type ControlButtonProps = {
  label: string;
  icon: SymbolViewProps["name"];
  /** Leave undefined for buttons that aren't toggles */
  isOn?: boolean;
  variant?: "default" | "danger";
  onPress: () => void;
};

function ControlButton({ label, icon, isOn, variant = "default", onPress }: ControlButtonProps) {
  const isDanger = variant === "danger";

  let iconColor: ColorValue = colors.textPrimary;
  if (isDanger) iconColor = colors.background;
  else if (isOn === false) iconColor = colors.textSecondary;

  return (
    <View className="w-[72px] items-center">
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        accessibilityRole={isOn === undefined ? "button" : "switch"}
        accessibilityLabel={label}
        accessibilityState={isOn === undefined ? undefined : { checked: isOn }}
        className={`size-[62px] items-center justify-center rounded-full ${
          isDanger ? "bg-error" : isOn ? "bg-background" : "bg-border"
        }`}
      >
        <SymbolView name={icon} size={30} tintColor={iconColor} />
      </TouchableOpacity>
      <Text className="mt-2 font-poppins text-[13px] leading-[18px] text-white">{label}</Text>
    </View>
  );
}
