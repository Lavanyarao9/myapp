import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { FlatList, Linking, Text, TouchableOpacity, View } from "react-native";

export default function TopUniversities({ navigation, route }: any) {
  const { country } = route.params || { country: "India" };

  const [data, setData] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    load();
  }, [country]);

  const load = async () => {
    const res = await fetch(
      "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json",
    );
    const json = await res.json();

    const filtered = json.filter((u: any) =>
      u.country.toLowerCase().includes(country.toLowerCase()),
    );

    setData(filtered.slice(0, 10));
  };

  // SAME COLORS AS YOUR MAIN SCREEN
  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const sub = darkMode ? "#9ca3af" : "#555";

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

      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginTop: 100,
          color: text,
        }}
      >
        Top Colleges in {country} 🔥
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: card,
              padding: 16,
              borderRadius: 14,
              marginTop: 12,
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 16, color: text }}>
              {item.name}
            </Text>

            <Text style={{ color: sub }}>
              {item["state-province"] || "N/A"}, {item.country}
            </Text>

            {/* OPEN WEBSITE */}
            <TouchableOpacity
              onPress={() => Linking.openURL(item.web_pages?.[0])}
              style={{
                marginTop: 10,
                backgroundColor: "#6366f1",
                padding: 10,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "white", textAlign: "center" }}>
                Open Website
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
