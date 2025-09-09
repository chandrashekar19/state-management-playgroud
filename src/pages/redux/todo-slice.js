import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


// Fetch todos from JSONPlaceholder
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
  return res.json()
})


const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], status: 'idle' },
  reducers: {
    addTodo: (state, action) => { state.items.unshift(action.payload) },
    toggleTodo: (state, action) => {
      const t = state.items.find(x => x.id === action.payload); if (t) t.completed = !t.completed
    },
    removeTodo: (state, action) => { state.items = state.items.filter(x => x.id !== action.payload) }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, state => { state.status = 'loading' })
      .addCase(fetchTodos.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchTodos.rejected, state => { state.status = 'failed' })
  }
})

export const { addTodo, toggleTodo, removeTodo } = todosSlice.actions
export default todosSlice.reducer