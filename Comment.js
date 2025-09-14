// Comment.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from "react-native";

export default function Comment() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    if (comment.trim() === "") return;
    const newComment = {
      id: Date.now().toString(),
      user: "User", // You can replace with dynamic user
      text: comment,
      likes: 0,
    };
    setComments([newComment, ...comments]); // newest on top
    setComment("");
  };

  const likeComment = (id) => {
    setComments(
      comments.map((c) =>
        c.id === id ? { ...c, likes: c.likes + 1 } : c
      )
    );
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentBox}>
      <Image
        source={{ uri: "https://via.placeholder.com/40" }}
        style={styles.avatar}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.userName}>{item.user}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => likeComment(item.id)}>
            <Text style={styles.actionText}>Like {item.likes > 0 ? `(${item.likes})` : ""}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 15 }}>
            <Text style={styles.actionText}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Write a comment..."
          value={comment}
          onChangeText={setComment}
        />
        <TouchableOpacity style={styles.button} onPress={addComment}>
          <Text style={styles.buttonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Comment List */}
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={renderComment}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f0f2f5" },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 15,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 25,
    alignItems: "center",
  },
  input: {
    flex: 1,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#1877F2",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginLeft: 5,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  commentBox: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: "bold", marginBottom: 2 },
  commentText: { fontSize: 15 },
  actions: { flexDirection: "row", marginTop: 5 },
  actionText: { color: "#1877F2", fontWeight: "500" },
});