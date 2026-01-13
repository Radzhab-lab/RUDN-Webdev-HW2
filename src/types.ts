export type Status = 0 | 1 | 2

export interface Task {
  id: number
  title: string
  description?: string
  dateCreated: Date
  status: Status
}
