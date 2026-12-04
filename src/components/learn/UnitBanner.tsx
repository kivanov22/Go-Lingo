import { Image, StyleSheet, View } from "react-native";

import { images } from "@/constants/images";

/** Learn screen scenery: the mascot in front of the palace, under a soft sky */
export function UnitBanner() {
  return (
    <View className="h-[220px] overflow-hidden" style={styles.sky}>
      <Image
        source={images.palace}
        className="absolute -bottom-1.5 -right-5 size-[240px]"
        resizeMode="contain"
      />
      <Image
        source={images.mascotWelcome}
        className="absolute bottom-2 left-10 size-[220px]"
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // Gradients are set with the React Native style prop, not a class name
  sky: {
    experimental_backgroundImage: "linear-gradient(180deg, #ffffff 0%, #dcebff 55%, #eef7e6 100%)",
  },
});
