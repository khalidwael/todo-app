import React, { useCallback } from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import TodoItem from "../components/TodoItem";
import { loadTodosFromStorage, deleteTodoWithStorage } from "../redux/todosSlice";

export default function CompletedScreen() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);

  useFocusEffect(
    useCallback(() => {
      dispatch(loadTodosFromStorage());
    }, [dispatch])
  );

  const deleteTodo = (id) => {
    dispatch(deleteTodoWithStorage(id));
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
