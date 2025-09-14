// App.js
import React, { useState } from 'react';
import { SafeAreaView, View, Button, StyleSheet } from 'react-native';
import Messenger from './Messenger';
import Comment from './Comment';

export default function App() {
  const [showMessenger, setShowMessenger] = useState(false);
  const [showComment, setShowComment] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button
          title="Open Messenger"
          onPress={() => {
            setShowMessenger(true);
            setShowComment(false);
          }}
        />
        <View style={{ height: 10 }} />
        <Button
          title="Open Comment"
          onPress={() => {
            setShowComment(true);
            setShowMessenger(false);
          }}
        />
      </View>

      {/* Messenger */}
      {showMessenger && (
        <View style={styles.componentsContainer}>
          <Messenger />
        </View>
      )}

      {/* Comment */}
      {showComment && (
        <View style={styles.componentsContainer}>
          <Comment />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 20,
  },
  componentsContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
});