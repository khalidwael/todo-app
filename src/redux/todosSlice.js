import { createSlice } from "@reduxjs/toolkit";
import { saveTodos as saveToStorage, loadTodos as loadFromStorage } from "../storage/todoStorage";

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {
    setTodos: (state, action) => {
      state.items = action.payload;
    },
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
      };
      state.items.unshift(newTodo);
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setTodos, addTodo, toggleTodo, deleteTodo, setLoading } = todosSlice.actions;
export default todosSlice.reducer;

// Thunks for AsyncStorage operations
export const loadTodosFromStorage = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));
    const todos = await loadFromStorage();
    dispatch(setTodos(todos));
  } catch (error) {
    console.error("Error loading todos:", error);
  } finally {
    dispatch(setLoading(false));
  }
};

export const addTodoWithStorage = (title, description) => async (dispatch, getState) => {
  if (!title.trim()) return;
  dispatch(addTodo({ title, description }));
  const { todos } = getState();
  await saveToStorage(todos.items);
};

export const toggleTodoWithStorage = (id) => async (dispatch, getState) => {
  dispatch(toggleTodo(id));
  const { todos } = getState();
  await saveToStorage(todos.items);
};

export const deleteTodoWithStorage = (id) => async (dispatch, getState) => {
  dispatch(deleteTodo(id));
  const { todos } = getState();
  await saveToStorage(todos.items);
};
