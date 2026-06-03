import { images } from "@/constants/images";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function SpeechBubble({ text, textClassName, bubbleStyle, tailStyle }: { text: string; textClassName: string; bubbleStyle: object; tailStyle?: object }) {
  return (
    <View style={[styles.bubble, bubbleStyle]}>
      <Text className={textClassName} style={styles.bubbleText}>
        {text}
      </Text>
      {tailStyle && <View style={[styles.bubbleTail, tailStyle]} />}
    </View>
  );
}

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Logo row */}
      <View className="flex-row items-center justify-center mt-2 px-6">
        <Image source={images.mascotLogo} style={styles.logoImage} resizeMode="contain" />
        <Text className="text-h3 font-bold color-text-primary ml-2">Triolingo</Text>
      </View>

      {/* Headline */}
      <View className="px-6 mt-8 items-center">
        <Text className="text-h1 color-text-primary text-center">Your AI language</Text>
        <View className="flex-row items-end">
          <Text className="text-h1 color-primary">teacher</Text>
          <Text className="text-h1 color-text-primary">.</Text>
        </View>
        <Text className="text-body-md color-text-secondary mt-2 text-center">Real conversations, personalized{"\n"}lessons, anytime, anywhere.</Text>
      </View>

      {/* Mascot + speech bubbles */}
      <View style={styles.mascotContainer}>
        {/* Hello! bubble — left side */}
        <SpeechBubble text="Hello!" textClassName="text-body-md color-text-primary" bubbleStyle={styles.bubbleHello} tailStyle={styles.tailHello} />

        {/* ¡Hola! bubble — top right */}
        <SpeechBubble text="¡Hola!" textClassName="text-body-md color-primary" bubbleStyle={styles.bubbleHola} tailStyle={styles.tailHola} />

        {/* 你好! bubble — bottom right */}
        <SpeechBubble text="你好!" textClassName="text-body-md" bubbleStyle={styles.bubbleNihao} tailStyle={styles.tailNihao} />

        <Image source={images.mascotWelcome} style={styles.mascotImage} resizeMode="contain" />
      </View>

      {/* Get Started button */}
      <View className="px-6 pb-6">
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={() => router.push("/")}>
          <Text className="text-body-lg" style={styles.buttonText}>
            Get Started
          </Text>
          <Text style={styles.buttonArrow}>›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  logoImage: {
    width: 40,
    height: 40,
  },
  mascotContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginTop: 8,
  },
  mascotImage: {
    width: 360,
    height: 360,
  },
  bubble: {
    position: "absolute",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  bubbleText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 16,
  },
  bubbleTail: {
    position: "absolute",
    width: 0,
    height: 0,
  },
  // Hello! — left of mascot, lower area
  bubbleHello: {
    backgroundColor: "#EEF3FF",
    left: 16,
    bottom: "70%",
  },
  tailHello: {
    borderLeftWidth: 0,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderRightColor: "transparent",
    borderTopColor: "#EEF3FF",
    bottom: -8,
    right: 14,
  },
  // ¡Hola! — top right of mascot
  bubbleHola: {
    backgroundColor: "#EEF3FF",
    right: 16,
    top: "18%",
  },
  tailHola: {
    borderLeftWidth: 8,
    borderRightWidth: 0,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderTopColor: "#EEF3FF",
    bottom: -8,
    left: 14,
  },
  // 你好! — right side, lower
  bubbleNihao: {
    backgroundColor: "#FFF0F0",
    right: "40%",
    bottom: "80%",
  },
  tailNihao: {
    borderLeftWidth: 8,
    borderRightWidth: 0,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderTopColor: "#FFF0F0",
    bottom: -8,
    left: 14,
  },
  button: {
    backgroundColor: "#6C4EF5",
    borderRadius: 20,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
  },
  buttonArrow: {
    color: "#FFFFFF",
    fontSize: 22,
    lineHeight: 24,
    fontFamily: "Poppins_600SemiBold",
  },
});
