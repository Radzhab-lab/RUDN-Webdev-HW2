import type { Status } from '../types'

export function getStatusColor(status: Status): string {
  if (status === 0) return '#616161'
  if (status === 1) return '#ff9800'
  return '#2e7d32'
}
