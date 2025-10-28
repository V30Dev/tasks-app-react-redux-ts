import { createSlice } from "@reduxjs/toolkit";

export interface Task {
	id: string,
	title: string,
	description: string,
	isCompleted: boolean,
}

const initialState: Task[] = [
	{
		id: "1",
		title: "Fix login validation",
		description: "Improve input validation and show proper error messages on failed login attempts.",
		isCompleted: false
	},
	{
		id: "2",
		title: "Design dashboard layout",
		description: "Create a responsive dashboard using TailwindCSS components and grid system.",
		isCompleted: true
	},
	{
		id: "3",
		title: "Add task filtering feature",
		description: "Allow users to filter tasks by completed, pending, or all categories.",
		isCompleted: false
	},
]

export const taskSlice = createSlice({
	name: 'tasks',
	initialState,
	reducers: {
		addTask: (state, action) => {
			state.push(action.payload)
		},
		deleteTask: (state, action) => {
			const taskFound = state.find(task => task.id === action.payload)

			if (taskFound) {
				state.splice(state.indexOf(taskFound), 1)
			}
		},
		updateTask: (state, action) => {
			const { id, title, description } = action.payload
			const taskToUpdate = state.find(task => task.id === id)

			if (taskToUpdate) {
				taskToUpdate.title = title
				taskToUpdate.description = description
			}
		},
		updateTaskStatus: (state, action) => {
			const { id, isCompleted } = action.payload
			const taskToUpdate = state.find(task => task.id === id)

			if (taskToUpdate) {
				taskToUpdate.isCompleted = !isCompleted
			}
		}
	}
})

export const { addTask, updateTask, deleteTask, updateTaskStatus } = taskSlice.actions
export default taskSlice.reducer