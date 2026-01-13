import axios from 'axios'
import type { Task } from '../types'

type RemoteTodo = { userId: number; id: number; title: string; completed: boolean }

const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos'

export async function fetchTasks(): Promise<Task[]> {
  const res = await axios.get<TodoResponse>(TODOS_URL)
  const data = res.data as RemoteTodo[]
  const tasks = data.slice(0, 50).map((item: RemoteTodo, idx: number): Task => ({
    id: item.id,
    title: item.title,
    description: '',
    dateCreated: new Date(Date.now() - idx * 1000 * 60),
    status: item.completed ? 2 : (item.id % 3 === 0 ? 1 : 0),
  }))
  return tasks
}

export async function fetchTaskById(id: number): Promise<Task | undefined> {
  const tasks = await fetchTasks()
  return tasks.find((task) => task.id === id)
}

type TodoResponse = RemoteTodo[]
