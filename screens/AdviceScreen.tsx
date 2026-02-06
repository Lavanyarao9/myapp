import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Share,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function AdviceScreen({ navigation }: any) {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // FETCH ADVICE
  const getAdvice = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://api.adviceslip.com/advice?timestamp=" + new Date().getTime(),
      );
      const json = await res.json();
      setAdvice(json.slip.advice);
    } catch (e) {
      Alert.alert("Error", "Could not fetch advice");
    }
    setLoading(false);
  };

  useEffect(() => {
    getAdvice();
  }, []);

  // SHARE
  const shareAdvice = async () => {
    if (!advice) return;
    await Share.share({ message: advice });
  };

  // COPY
  const copyAdvice = async () => {
    if (!advice) return;
    await Clipboard.setStringAsync(advice);
    Alert.alert("Copied", "Advice copied to clipboard");
  };

  // COLORS
  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";

  return (
    <View style={{ flex: 1, backgroundColor: bg, padding: 20 }}>
      {/* BACK BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ position: "absolute", top: 50, right: 20 }}
      >
        <Ionicons name="arrow-back" size={28} color={text} />
      </TouchableOpacity>

      {/* DARK MODE BUTTON */}
      <TouchableOpacity
        onPress={() => setDarkMode(!darkMode)}
        style={{ position: "absolute", top: 50, left: 20 }}
      >
        <Ionicons name={darkMode ? "sunny" : "moon"} size={26} color={text} />
      </TouchableOpacity>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 100,
          marginBottom: 20,
          color: text,
        }}
      >
        Student Advice 💡
      </Text>

      {/* ADVICE CARD */}
      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <View
          style={{
            backgroundColor: card,
            padding: 25,
            borderRadius: 20,
            elevation: 4,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              textAlign: "center",
              color: text,
            }}
          >
            {advice}
          </Text>
        </View>
      )}

      {/* BUTTON ROW */}
      <View style={{ flexDirection: "row", marginTop: 20 }}>
        <TouchableOpacity
          onPress={getAdvice}
          style={{
            flex: 1,
            backgroundColor: "#2563eb",
            padding: 14,
            borderRadius: 12,
            marginRight: 8,
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>New Advice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={shareAdvice}
          style={{
            flex: 1,
            backgroundColor: "#10b981",
            padding: 14,
            borderRadius: 12,
            marginLeft: 8,
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* COPY BUTTON */}
      <TouchableOpacity
        onPress={copyAdvice}
        style={{
          marginTop: 12,
          backgroundColor: "#8b5cf6",
          padding: 14,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Copy Advice</Text>
      </TouchableOpacity>
    </View>
  );
}
