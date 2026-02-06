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

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleRegister = () => {
    if (!name || !email || !pass || !confirm) {
      Alert.alert("Please fill all fields");
      return;
    }

    if (pass !== confirm) {
      Alert.alert("Passwords do not match");
      return;
    }

    Alert.alert("Registered successfully");

    navigation.navigate("Login", {
      name: name,
      email: email,
    });
  };

  // COLORS
  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const inputBg = darkMode ? "#111827" : "#f3f4f6";
  const placeholder = darkMode ? "#9ca3af" : "#6b7280";

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: bg,
        justifyContent: "center",
        padding: 20,
      }}
    >
      {/* DARK MODE TOGGLE */}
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
          <Text style={{ color: placeholder }}>Create your account</Text>
        </View>

        {/* NAME */}
        <TextInput
          placeholder="Full Name"
          placeholderTextColor={placeholder}
          value={name}
          onChangeText={setName}
          style={{
            backgroundColor: inputBg,
            color: text,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        />

        {/* EMAIL */}
        <TextInput
          placeholder="Email"
          placeholderTextColor={placeholder}
          value={email}
          onChangeText={setEmail}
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
          placeholderTextColor={placeholder}
          secureTextEntry
          value={pass}
          onChangeText={setPass}
          style={{
            backgroundColor: inputBg,
            color: text,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        />

        {/* CONFIRM PASSWORD */}
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor={placeholder}
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
          style={{
            backgroundColor: inputBg,
            color: text,
            padding: 16,
            borderRadius: 12,
            marginBottom: 18,
          }}
        />

        {/* BUTTON */}
        <TouchableOpacity
          onPress={handleRegister}
          style={{
            backgroundColor: "#2563eb",
            padding: 18,
            borderRadius: 14,
          }}
        >
          <Text
            style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}
          >
            Create Account
          </Text>
        </TouchableOpacity>

        {/* LOGIN */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={{ marginTop: 15 }}
        >
          <Text style={{ textAlign: "center", color: text }}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
