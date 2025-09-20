import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import CounterApp from "./CounterApp"; // adjust path if needed
import ColorChangerApp from "./ColorChangerApp"; // adjust path if needed

export default function App() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <CounterApp />
      <ColorChangerApp setBgColor={setBgColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});