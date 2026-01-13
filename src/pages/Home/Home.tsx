import { Box, Paper, Typography, CircularProgress } from '@mui/material'
import TaskCard from '../../components/TaskCard/TaskCard'
import { useTasks } from '../../hooks/useTasks'
import { getStatusColor } from '../../utils/statusColors'
import type { Status } from '../../types'

const STATUS_LABELS = ['К выполнению', 'В работе', 'Выполнено']

const Home = () => {
  const { data: tasks, isLoading } = useTasks()

  if (isLoading) return <CircularProgress />

  const statuses: Status[] = [0, 1, 2]
  const list = tasks || []

  return (
    <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
      {statuses.map((status) => {
        const color = getStatusColor(status)
        const items = list.filter((it) => it.status === status)
        return (
          <Box key={status} sx={{ flex: 1 }}>
            <Paper sx={{ p: 2, minHeight: 400, borderTop: `4px solid ${color}` }} elevation={2}>
              <Typography variant="h6" sx={{ mb: 2, color }}>{STATUS_LABELS[status]}</Typography>
              <Box>
                {items.map((it) => <TaskCard key={it.id} task={it} />)}
              </Box>
            </Paper>
          </Box>
        )
      })}
    </Box>
  )
}

export default Home
