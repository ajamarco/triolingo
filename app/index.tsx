import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-h1 color-text-primary mb-6">Home</Text>
      <TouchableOpacity className="bg-primary px-8 py-4 rounded-2xl" onPress={() => router.push("/onboarding")}>
        <Text className="text-body-lg" style={{ color: "#fff", fontFamily: "Poppins_600SemiBold" }}>
          Go to Onboarding
        </Text>
      </TouchableOpacity>
    </View>
  );
}
