import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignInSignUpModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"welcome" | "signup">("welcome");
  const [phone, setPhone] = useState("");

  const handleChange = (text: string) => {
    // only numbers allowed
    const cleaned = text.replace(/[^0-9]/g, "");
    setPhone(cleaned);

    // ✅ close modal automatically when 10 digits entered
    if (cleaned.length === 10) {
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <LinearGradient
        colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.2)"]}
        style={styles.overlay}
      >
        <View style={styles.modalContainer}>
          {step === "welcome" ? (
            <>
              <Text style={styles.title}>
                Read the World Updates at Your Hands!
              </Text>
              <Text style={styles.description}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() => setStep("signup")}
              >
                <Text style={styles.buttonText}>Signup Now</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.title}>Signup</Text>
              <TextInput
                placeholder="Enter your number"
                placeholderTextColor="#999"
                style={styles.input}
                keyboardType="phone-pad"
                maxLength={10} // ✅ max 10 digits
                value={phone}
                onChangeText={handleChange}
              />
              <TouchableOpacity style={styles.button} onPress={onClose}>
                <Text style={styles.buttonText}>Signup Now</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 20,
    paddingTop: 28,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    position: "absolute",
    bottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "BeVietnamPro_700Bold",
    marginBottom: 18,
    textAlign: "left",
    lineHeight: 26,
  },
  description: {
    fontSize: 14,
    fontFamily: "BeVietnamPro_500Medium",
    color: "#444",
    marginBottom: 20,
    textAlign: "left",
    lineHeight: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 16,
    padding: 12,
    fontSize: 14,
    fontFamily: "BeVietnamPro_500Medium",
    marginBottom: 16,
    backgroundColor: "#fafafa",
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 18,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontFamily: "BeVietnamPro_500Medium",
  },
});
