import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Alert,
    Image,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function LoginScreen({ navigation, route }: any) {
  const [emailInput, setEmailInput] = useState("");
  const [pass, setPass] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // data from register
  const regName = route?.params?.name || "";
  const regEmail = route?.params?.email || "";

  const handleLogin = () => {
    navigation.navigate("Home", {
      name: regName || "User",
      email: regEmail || emailInput,
    });
  };

  // COLORS
  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const inputBg = darkMode ? "#111827" : "#f3f4f6";

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: bg,
        justifyContent: "center",
        padding: 20,
      }}
    >
      {/* DARK MODE BUTTON */}
      <TouchableOpacity
        onPress={() => setDarkMode(!darkMode)}
        style={{ position: "absolute", top: 50, right: 20 }}
      >
        <Ionicons name={darkMode ? "sunny" : "moon"} size={28} color={text} />
      </TouchableOpacity>

      <View
        style={{
          backgroundColor: card,
          borderRadius: 22,
          padding: 25,
          elevation: 6,
        }}
      >
        {/* LOGO */}
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <Image
            source={require("../assets/images/icon.png")}
            style={{ width: 70, height: 70 }}
          />
          <Text
            style={{
              fontSize: 26,
              fontWeight: "bold",
              marginTop: 10,
              color: text,
            }}
          >
            UniGuide
          </Text>
          <Text style={{ color: darkMode ? "#9ca3af" : "#6b7280" }}>
            Find universities. Get guidance.
          </Text>
        </View>

        {/* EMAIL */}
        <TextInput
          placeholder="Email"
          placeholderTextColor={darkMode ? "#9ca3af" : "#6b7280"}
          value={emailInput}
          onChangeText={setEmailInput}
          style={{
            backgroundColor: inputBg,
            color: text,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        />

        {/* PASSWORD */}
        <TextInput
          placeholder="Password"
          placeholderTextColor={darkMode ? "#9ca3af" : "#6b7280"}
          secureTextEntry
          value={pass}
          onChangeText={setPass}
          style={{
            backgroundColor: inputBg,
            color: text,
            padding: 16,
            borderRadius: 12,
            marginBottom: 6,
          }}
        />

        {/* FORGOT PASSWORD */}
        <TouchableOpacity
          onPress={() => Alert.alert("Forgot Password", "UI only")}
        >
          <Text
            style={{
              textAlign: "right",
              color: "#2563eb",
              marginBottom: 18,
              fontSize: 13,
            }}
          >
            Forgot Password?
          </Text>
        </TouchableOpacity>

        {/* LOGIN BUTTON */}
        <TouchableOpacity
          onPress={handleLogin}
          style={{
            backgroundColor: "#2563eb",
            padding: 18,
            borderRadius: 14,
          }}
        >
          <Text
            style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}
          >
            Login
          </Text>
        </TouchableOpacity>

        {/* REGISTER */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Register")}
          style={{ marginTop: 15 }}
        >
          <Text style={{ textAlign: "center", color: text }}>
            Don’t have an account? Register now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
