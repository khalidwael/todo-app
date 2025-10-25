import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveTodos = async (todos) => {
  try {
    await AsyncStorage.setItem("todos", JSON.stringify(todos));
  } catch (err) {
    console.log("Error saving todos:", err);
  }
};

export const loadTodos = async () => {
  try {
    const data = await AsyncStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log("Error loading todos:", err);
    return [];
  }
};
