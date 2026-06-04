import { SocialButton } from "@/components/SocialButton";
import { VerificationModal } from "@/components/VerificationModal";
import { images } from "@/constants/images";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [verifying, setVerifying] = useState(false);

  return (
    <>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Back button */}
          <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center mb-4">
            <Ionicons name="chevron-back" size={24} color="#0D132B" />
          </TouchableOpacity>

          {/* Header */}
          <Text className="text-h1 color-text-primary mb-1">Create your account</Text>
          <Text className="text-body-md color-text-secondary mb-6">Start your language journey today ✨</Text>

          {/* Mascot with sparkles */}
          <View className="items-center mb-6">
            <View>
              <Text style={[styles.sparkle, { top: -8, left: -16, fontSize: 20, color: "#FFC800" }]}>✦</Text>
              <Text style={[styles.sparkle, { top: 10, right: -20, fontSize: 16, color: "#4D8BFF" }]}>✦</Text>
              <Text style={[styles.sparkle, { bottom: 4, right: -8, fontSize: 13, color: "#FFC800" }]}>✦</Text>
              <Image source={images.mascotAuth} style={{ width: 140, height: 140 }} resizeMode="contain" />
            </View>
          </View>

          {/* Email input */}
          <View className="border border-border rounded-[16px] px-4 pt-3 pb-3 bg-white mb-4" style={styles.shadow}>
            <Text className="text-body-sm color-text-secondary mb-1">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
          </View>

          {/* Password input */}
          <View className="flex-row items-center border border-border rounded-[16px] px-4 pt-3 pb-3 bg-white mb-6" style={styles.shadow}>
            <View className="flex-1">
              <Text className="text-body-sm color-text-secondary mb-1">Password</Text>
              <TextInput value={password} onChangeText={setPassword} secureTextEntry={!showPassword} placeholder="••••••••" placeholderTextColor="#9CA3AF" style={styles.input} />
            </View>
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="ml-2">
              <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={22} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Sign Up button */}
          <TouchableOpacity className="bg-primary rounded-[16px] py-[18px] items-center mb-6" activeOpacity={0.85} onPress={() => setVerifying(true)}>
            <Text className="text-body-lg font-semibold text-white">Sign Up</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-5">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-body-sm color-text-secondary mx-4">or continue with</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* Social buttons */}
          <View className="gap-3 mb-8">
            <SocialButton icon={<Ionicons name="logo-google" size={22} color="#DB4437" />} label="Continue with Google" />
            <SocialButton icon={<Ionicons name="logo-facebook" size={22} color="#1877F2" />} label="Continue with Facebook" />
            <SocialButton icon={<Ionicons name="logo-apple" size={22} color="#000000" />} label="Continue with Apple" />
          </View>

          {/* Bottom link */}
          <View className="flex-row items-center justify-center pb-4">
            <Text className="text-body-md color-text-secondary">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/sign-in")}>
              <Text className="text-body-md color-primary font-semibold">Log in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
      <VerificationModal visible={verifying} email={email} onClose={() => setVerifying(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  input: {
    fontFamily: "Poppins_400Regular",
    fontSize: 15,
    color: "#0D132B",
    padding: 0,
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sparkle: {
    position: "absolute",
    zIndex: 1,
  },
});
