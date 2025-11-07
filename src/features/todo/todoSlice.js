import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{
        id: 1,
        text: "Hello world"
    }]
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        editTodo: (state, action) => {
            state.todos = state.todos.map((todo) => todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo)
        }
    }
})

export const { addTodo, removeTodo, editTodo } = todoSlice.actions

export default todoSlice.reducer

{/* 
This is mostly syntax based, 
first we import createSlice and nanoid from @reduxjs/toolkit.
Then we define the initial state with a todos array containing one todo item.(we have to give an initial state otherwise redux will complain)
Next, we create a todoSlice using createSlice,(we have to create a slice for every feature of our app)
defining the name, initial state, and reducers for adding, removing, and editing todos.(inside slice we have to name it and define initial state and reducers. In reducerswe give functionality, and in it we have 2 fixed properties state and action)(state is current state of the slice and action is what we dispatch to change the state)
Finally, we export the action creators and the reducer for use in the Redux store.(We have to export all our reducers i.e. functaionalities to use them in our app and also make the reducer available to the store)
*/}