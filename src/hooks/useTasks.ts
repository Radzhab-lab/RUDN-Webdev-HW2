import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { fetchTasks } from '../api/tasks'
import type { Task } from '../types'

const TASKS_QUERY_KEY = ['tasks'] as const

export function useTasks() {
  return useQuery<Task[]>({ queryKey: TASKS_QUERY_KEY, queryFn: fetchTasks, staleTime: 1000 * 60 * 5 })
}

export function useTaskById(id?: number) {
  const { data } = useTasks()
  const task = data?.find((it: Task) => it.id === id)
  return task
}

export function useCreateTask() {
  const client = useQueryClient()
  return useMutation<Task, Error, { title: string; description?: string }>({
    mutationFn: (newTask) => {
      const created: Task = {
        id: Math.floor(Math.random() * 1000000),
        title: newTask.title,
        description: newTask.description || '',
        dateCreated: new Date(),
        status: 0,
      }
      return Promise.resolve(created)
    },
    onSuccess: (created) => {
      client.setQueryData<Task[]>(TASKS_QUERY_KEY, (old) => (old ? [created, ...old] : [created]))
    },
  })
}

export function useUpdateTask() {
  const client = useQueryClient()
  return useMutation<Task, Error, Task>({
    mutationFn: (updated) => Promise.resolve(updated),
    onSuccess: (updated) => {
      client.setQueryData<Task[]>(TASKS_QUERY_KEY, (old) => (old || []).map((it) => (it.id === updated.id ? updated : it)))
    },
  })
}

export function useDeleteTask() {
  const client = useQueryClient()
  return useMutation<number, Error, number>({
    mutationFn: (id) => Promise.resolve(id),
    onSuccess: (id) => {
      client.setQueryData<Task[]>(TASKS_QUERY_KEY, (old) => (old || []).filter((it) => it.id !== id))
    },
  })
}
