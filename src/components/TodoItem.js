import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function TodoItem({
  todo,
  onDelete,
  onComplete,
  completedScreen,
}) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate("TodoDetails", { todo })}
    >
      <View style={styles.row}>
        <Text
          style={[
            styles.title,
            todo.completed && {
              textDecorationLine: "line-through",
              color: "gray",
            },
          ]}
        >
          {todo.title}
        </Text>

        <View style={styles.icons}>
          {!completedScreen && (
            <TouchableOpacity onPress={() => onComplete(todo.id)}>
              <Ionicons
                name={todo.completed ? "arrow-undo" : "checkmark-done"}
                size={24}
                color={todo.completed ? "gray" : "green"}
                style={styles.icon}
              />
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={() => onDelete(todo.id)}>
            <Ionicons name="trash" size={24} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#f8f8f8",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontSize: 16, fontWeight: "bold" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  icons: {
    flexDirection: "row",
  },
  icon: { marginRight: 10 },
});
