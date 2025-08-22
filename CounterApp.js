import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter App</Text>
      <Text style={styles.counter}>{count}</Text>
      <Button title="INCREMENT" onPress={() => setCount(count + 1)} />
      <Button title="DECREMENT" onPress={() => setCount(count - 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 40, // space between CounterApp and ColorChangerApp
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 10,
  },
  counter: {
    fontSize: 30,
    marginVertical: 10,
  },
});