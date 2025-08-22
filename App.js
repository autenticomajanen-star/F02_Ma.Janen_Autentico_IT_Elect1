import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import CounterApp from "./CounterApp";
import ColorChangerApp from "./ColorChangerApp";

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
    flex: 1, // take full screen
    justifyContent: "center", // center vertically
    alignItems: "center", // center horizontally
  },
});