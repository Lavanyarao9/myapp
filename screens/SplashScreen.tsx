import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace("Login");
    }, 2500);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#E6E6FA", // lavender
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* APP ICON */}
      <Image
        source={require("../assets/images/icon.png")}
        style={{ width: 140, height: 140, marginBottom: 20 }}
      />

      {/* APP NAME */}
      <Text
        style={{
          fontSize: 36,
          fontWeight: "bold",
          color: "#111",
        }}
      >
        UniGuide
      </Text>

      {/* TAGLINE */}
      <Text
        style={{
          marginTop: 10,
          fontSize: 16,
          color: "#555",
        }}
      >
        Find universities. Get guidance.
      </Text>
    </View>
  );
}
