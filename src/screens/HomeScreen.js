import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";
import {
  loadTodosFromStorage,
  addTodoWithStorage,
  toggleTodoWithStorage,
  deleteTodoWithStorage,
} from "../redux/todosSlice";

export default function HomeScreen() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    dispatch(loadTodosFromStorage());
  }, [dispatch]);

  const addTodo = (title, description) => {
    dispatch(addTodoWithStorage(title, description));
  };

  const toggleComplete = (id) => {
    dispatch(toggleTodoWithStorage(id));
  };

  const deleteTodo = (id) => {
    dispatch(deleteTodoWithStorage(id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  return (
    <View style={styles.container}>
      {/* 🔹 Header */}
      <View style={styles.header}>
        <Ionicons name="checkmark-done-circle" size={28} color="white" />
        <Text style={styles.headerText}>TODO APP</Text>
      </View>

      <TodoForm onAddTodo={addTodo} />

      <View style={styles.filterContainer}>
        {["All", "Active", "Completed"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.filterBtn,
              filter === type && styles.activeFilterBtn,
            ]}
            onPress={() => setFilter(type)}
          >
            <Text
              style={[
                styles.filterText,
                filter === type && styles.activeFilterText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredTodos.filter(
          (todo) => !todo.completed || filter === "Completed"
        )}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onComplete={toggleComplete}
            onDelete={deleteTodo}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
    paddingVertical: 18,
    borderRadius: 8,
    marginBottom: 10,
  },
  headerText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 8,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  filterBtn: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#000",
    alignItems: "center",
  },
  activeFilterBtn: {
    backgroundColor: "black",
  },
  filterText: {
    color: "black",
    fontWeight: "bold",
  },
  activeFilterText: {
    color: "white",
  },
});
