import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
}

export function SocialButton({ icon, label, onPress }: SocialButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} className="flex-row items-center border border-border rounded-[16px] py-4 px-5 bg-white" style={styles.shadow}>
      <View className="w-7 items-center">{icon}</View>
      <Text className="flex-1 text-center text-body-md font-medium color-text-primary">{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
});
