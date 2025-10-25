import React, { useState, useCallback } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import TodoItem from "../components/TodoItem";

export default function CompletedScreen() {
  const [todos, setTodos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadTodos();
    }, [])
  );

  const loadTodos = async () => {
    const saved = await AsyncStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  };

  const deleteTodo = async (id) => {
    const updated = todos.filter((todo) => todo.id !== id);
    await AsyncStorage.setItem("todos", JSON.stringify(updated));
    setTodos(updated);
  };

  return (
    <View style={styles.container}>
      {todos.filter((t) => t.completed).length === 0 ? (
        <Text>No completed todos yet!</Text>
      ) : (
        <FlatList
          data={todos.filter((todo) => todo.completed)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem todo={item} onDelete={deleteTodo} completedScreen />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
