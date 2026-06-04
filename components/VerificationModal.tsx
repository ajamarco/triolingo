import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Props {
  visible: boolean;
  email: string;
  onClose: () => void;
}

const CODE_LENGTH = 6;

export function VerificationModal({ visible, email, onClose }: Props) {
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputs = useRef<(TextInput | null)[]>([]);

  // Reset code when modal opens
  useEffect(() => {
    if (visible) {
      setCode(Array(CODE_LENGTH).fill(""));
      setTimeout(() => inputs.current[0]?.focus(), 150);
    }
  }, [visible]);

  function handleChange(text: string, index: number) {
    // Only accept single digit
    const digit = text.replace(/[^0-9]/g, "").slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);

    if (digit) {
      if (index < CODE_LENGTH - 1) {
        inputs.current[index + 1]?.focus();
      } else {
        // Last digit entered — verify
        const full = next.join("");
        if (full.length === CODE_LENGTH) {
          inputs.current[index]?.blur();
          setTimeout(() => router.replace("/"), 300);
        }
      }
    }
  }

  function handleKeyPress(e: { nativeEvent: { key: string } }, index: number) {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  }

  const maskedEmail = email ? email.replace(/(.{2}).+(@.+)/, (_, a, b) => `${a}${"*".repeat(email.indexOf("@") - 2)}${b}`) : "your email";

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
      <View style={styles.avoidingView}>
        <View style={styles.sheet}>
          {/* Handle bar */}
          <View style={styles.handle} />

          {/* Header */}
          <Text style={styles.title}>Check your email</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to{"\n"}
            <Text style={styles.email}>{maskedEmail}</Text>
          </Text>

          {/* Code inputs */}
          <View style={styles.codeRow}>
            {Array(CODE_LENGTH)
              .fill(null)
              .map((_, i) => (
                <TextInput
                  key={i}
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  value={code[i]}
                  onChangeText={(t) => handleChange(t, i)}
                  onKeyPress={(e) => handleKeyPress(e, i)}
                  keyboardType="number-pad"
                  maxLength={2}
                  selectTextOnFocus
                  style={[styles.digitBox, code[i] ? styles.digitBoxFilled : null]}
                  caretHidden
                />
              ))}
          </View>

          {/* Resend */}
          <TouchableOpacity style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't get the code? </Text>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  avoidingView: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 290,
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 40,
    alignItems: "center",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
    marginBottom: 24,
  },
  title: {
    fontFamily: "Poppins_700Bold",
    fontSize: 22,
    color: "#0D132B",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  email: {
    fontFamily: "Poppins_500Medium",
    color: "#0D132B",
  },
  codeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  digitBox: {
    width: 48,
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
    textAlign: "center",
    fontFamily: "Poppins_600SemiBold",
    fontSize: 22,
    color: "#0D132B",
  },
  digitBoxFilled: {
    borderColor: "#6C4EF5",
    backgroundColor: "#EEF3FF",
  },
  resendRow: {
    flexDirection: "row",
  },
  resendText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "#6B7280",
  },
  resendLink: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: "#6C4EF5",
  },
});
