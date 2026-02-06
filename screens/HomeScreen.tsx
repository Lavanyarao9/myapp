import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen({ navigation, route }: any) {
  const name = route?.params?.name || "User";
  const email = route?.params?.email || "user@email.com";

  const [darkMode, setDarkMode] = useState(false);

  // COLORS
  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const text = darkMode ? "#ffffff" : "#111111";

  return (
    <View style={{ flex: 1, backgroundColor: bg, padding: 20 }}>
      {/* DARK MODE BUTTON */}
      <TouchableOpacity
        onPress={() => setDarkMode(!darkMode)}
        style={{ position: "absolute", top: 50, right: 20 }}
      >
        <Ionicons name={darkMode ? "sunny" : "moon"} size={28} color={text} />
      </TouchableOpacity>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          marginTop: 100,
          color: text,
        }}
      >
        UniGuide
      </Text>

      {/* WELCOME */}
      <Text style={{ color: text, marginBottom: 30 }}>Welcome, {name}</Text>

      {/* UNIVERSITY BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.navigate("University", { darkMode })}
        style={{
          backgroundColor: "#2563eb",
          padding: 24,
          borderRadius: 18,
          marginBottom: 18,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18 }}>
          🎓 University Search
        </Text>
      </TouchableOpacity>

      {/* ADVICE BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Advice", { darkMode })}
        style={{
          backgroundColor: "#10b981",
          padding: 24,
          borderRadius: 18,
          marginBottom: 18,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18 }}>💡 Student Advice</Text>
      </TouchableOpacity>

      {/* PROFILE BUTTON */}
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("Profile", {
            name,
            email,
            darkMode,
          })
        }
        style={{
          backgroundColor: "#8b5cf6",
          padding: 24,
          borderRadius: 18,
          marginBottom: 18,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 18 }}>👤 Profile</Text>
      </TouchableOpacity>

      {/* LOGOUT */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
        style={{
          backgroundColor: "#111827",
          padding: 18,
          borderRadius: 18,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
