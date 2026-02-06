import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Linking,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function UniversityScreen({ navigation }: any) {
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [sortAZ, setSortAZ] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const fetchData = async () => {
    if (!country.trim()) return;

    try {
      setLoading(true);

      const res = await fetch(
        "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json",
      );

      const json = await res.json();

      let result = json.filter((u: any) =>
        u.country.toLowerCase().includes(country.toLowerCase()),
      );

      if (state.trim()) {
        result = result.filter((u: any) =>
          u["state-province"]?.toLowerCase().includes(state.toLowerCase()),
        );
      }

      result.sort((a: any, b: any) =>
        sortAZ ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
      );

      setData(result);
    } catch (e) {
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  const bg = darkMode ? "#0f172a" : "#E6E6FA";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#ffffff" : "#111111";
  const sub = darkMode ? "#9ca3af" : "#555";
  const inputBg = darkMode ? "#111827" : "#ffffff";
  const placeholder = darkMode ? "#9ca3af" : "#6b7280";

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

      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 100,
          color: text,
        }}
      >
        University Explorer 🎓
      </Text>

      <TextInput
        placeholder="Search by country"
        placeholderTextColor={placeholder}
        value={country}
        onChangeText={setCountry}
        style={{
          backgroundColor: inputBg,
          color: text,
          padding: 14,
          borderRadius: 12,
          marginTop: 20,
        }}
      />

      <TextInput
        placeholder="Search by state"
        placeholderTextColor={placeholder}
        value={state}
        onChangeText={setState}
        style={{
          backgroundColor: inputBg,
          color: text,
          padding: 14,
          borderRadius: 12,
          marginTop: 10,
        }}
      />

      {/* SEARCH */}
      <TouchableOpacity
        onPress={fetchData}
        style={{
          backgroundColor: "#2563eb",
          padding: 14,
          borderRadius: 12,
          marginTop: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Search Universities
        </Text>
      </TouchableOpacity>

      {/* SORT */}
      <TouchableOpacity
        onPress={() => {
          setSortAZ(!sortAZ);
          fetchData();
        }}
        style={{
          backgroundColor: "#6b7280",
          padding: 12,
          borderRadius: 10,
          marginTop: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Sort: {sortAZ ? "A → Z" : "Z → A"}
        </Text>
      </TouchableOpacity>

      {/* TOP COLLEGES */}
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("TopUniversities", {
            country: country || "India",
          })
        }
        style={{
          backgroundColor: "#10b981",
          padding: 14,
          borderRadius: 12,
          marginTop: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Top Colleges
        </Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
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

            {/* OPEN WEBSITE DIRECTLY */}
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
