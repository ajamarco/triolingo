import { images } from "@/constants/images";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function SpeechBubble({ text, textClassName, bubbleClassName, tailClassName }: { text: string; textClassName: string; bubbleClassName: string; tailClassName?: string }) {
  return (
    <View className={`absolute px-5 py-3 rounded-[20px] shadow-sm ${bubbleClassName}`}>
      <Text className={textClassName}>{text}</Text>
      {tailClassName && <View className={`absolute w-0 h-0 ${tailClassName}`} />}
    </View>
  );
}

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Logo row */}
      <View className="flex-row items-center justify-center mt-2 px-6">
        <Image source={images.mascotLogo} className="w-10 h-10" resizeMode="contain" />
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
      <View className="flex-1 items-center justify-center relative mt-2">
        {/* Hello! bubble — left side */}
        <SpeechBubble
          text="Hello!"
          textClassName="text-body-lg font-medium color-text-primary"
          bubbleClassName="bg-[#EEF3FF] left-4 bottom-[70%]"
          tailClassName="border-l-0 border-r-8 border-t-8 border-r-transparent border-t-[#EEF3FF] -bottom-2 right-3.5"
        />

        {/* ¡Hola! bubble — top right */}
        <SpeechBubble
          text="¡Hola!"
          textClassName="text-body-lg font-medium color-primary"
          bubbleClassName="bg-[#EEF3FF] right-4 top-[18%]"
          tailClassName="border-l-8 border-r-0 border-t-8 border-l-transparent border-t-[#EEF3FF] -bottom-2 left-3.5"
        />

        {/* 你好! bubble — bottom right */}
        <SpeechBubble
          text="你好!"
          textClassName="text-body-lg font-medium color-text-primary"
          bubbleClassName="bg-[#FFF0F0] right-[40%] bottom-[80%]"
          tailClassName="border-l-8 border-r-0 border-t-8 border-l-transparent border-t-[#FFF0F0] -bottom-2 left-3.5"
        />

        <Image source={images.mascotWelcome} className="w-90 h-90" resizeMode="contain" />
      </View>

      {/* Get Started button */}
      <View className="px-6 pb-6">
        <TouchableOpacity className="bg-primary rounded-[20px] py-4.5 flex-row items-center justify-center gap-2" activeOpacity={0.85} onPress={() => router.push("/sign-up")}>
          <Text className="text-body-lg font-semibold text-white">Get Started</Text>
          <Text className="text-[22px] leading-[24px] font-semibold text-white">›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // SafeAreaView requires StyleSheet — className not supported
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
