import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen({ navigation, route }: any) {
  const [darkMode, setDarkMode] = useState(false);

  // user data from login/register
  const name = route?.params?.name || "User";
  const email = route?.params?.email || "user@email.com";

  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const sub = darkMode ? "#9ca3af" : "#555";

  return (
    <View style={{ flex: 1, backgroundColor: bg, padding: 20 }}>
      {/* BACK */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ position: "absolute", top: 50, right: 20 }}
      >
        <Ionicons name="arrow-back" size={28} color={text} />
      </TouchableOpacity>

      {/* DARK MODE */}
      <TouchableOpacity
        onPress={() => setDarkMode(!darkMode)}
        style={{ position: "absolute", top: 50, left: 20 }}
      >
        <Ionicons name={darkMode ? "sunny" : "moon"} size={26} color={text} />
      </TouchableOpacity>

      {/* PROFILE HEADER */}
      <View style={{ alignItems: "center", marginTop: 100 }}>
        <View
          style={{
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: "#6366f1",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="person" size={50} color="#fff" />
        </View>

        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            color: text,
            marginTop: 10,
          }}
        >
          {name}
        </Text>

        <Text style={{ color: sub }}>{email}</Text>
      </View>

      {/* INFO CARD */}
      <View
        style={{
          backgroundColor: card,
          padding: 20,
          borderRadius: 16,
          marginTop: 30,
        }}
      >
        <Text style={{ color: sub, marginBottom: 8 }}>Phone</Text>
        <Text style={{ color: text, marginBottom: 15 }}>9876543210</Text>

        <Text style={{ color: sub, marginBottom: 8 }}>College</Text>
        <Text style={{ color: text, marginBottom: 15 }}>
          St Aloysius University
        </Text>

        <Text style={{ color: sub, marginBottom: 8 }}>Course</Text>
        <Text style={{ color: text, marginBottom: 15 }}>MCA</Text>

        <Text style={{ color: sub, marginBottom: 8 }}>Country</Text>
        <Text style={{ color: text }}>India</Text>
      </View>

      {/* EDIT PROFILE */}
      <TouchableOpacity
        onPress={() => Alert.alert("Edit Profile", "UI only")}
        style={{
          backgroundColor: "#2563eb",
          padding: 14,
          borderRadius: 12,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Edit Profile</Text>
      </TouchableOpacity>

      {/* TERMS */}
      <TouchableOpacity
        onPress={() => Alert.alert("Terms", "UI only")}
        style={{
          backgroundColor: "#6366f1",
          padding: 14,
          borderRadius: 12,
          marginTop: 10,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Terms & Conditions
        </Text>
      </TouchableOpacity>
    </View>
  );
}
