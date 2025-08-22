import React from "react";
import { View, Button, StyleSheet, Text } from "react-native";

export default function ColorChangerApp({ setBgColor }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Color Changer App</Text>
      <Button title="WHITE" onPress={() => setBgColor("white")} />
      <Button title="LIGHT BLUE" onPress={() => setBgColor("lightblue")} />
      <Button title="LIGHT GREEN" onPress={() => setBgColor("lightgreen")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
});