import { useParams, useNavigate } from 'react-router-dom'
import { Paper, Typography, Box, Button, Stack } from '@mui/material'
import { useTaskById, useUpdateTask, useDeleteTask } from '../../hooks/useTasks'
import type { Status, Task } from '../../types'
import { getStatusColor } from '../../utils/statusColors'

const STATUS_LABELS = ['К выполнению', 'В работе', 'Выполнено']

export default function TaskDetails() {
  const { id } = useParams()
  const taskId = Number(id)
  const task = useTaskById(taskId)
  const update = useUpdateTask()
  const remove = useDeleteTask()
  const nav = useNavigate()

  if (!task) return <Typography>Задача не найдена</Typography>

  const currentTask = task as Task

  function onChangeStatus(newStatus: Status) {
    update.mutate({ ...currentTask, status: newStatus })
  }

  function onDelete() {
    remove.mutate(currentTask.id, { onSuccess: () => nav('/board') })
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Задача #{currentTask.id} — {currentTask.title}</Typography>

      <Typography sx={{ mb: 1 }}>Описание: {currentTask.description || '-'}</Typography>
      <Typography sx={{ mb: 1 }}>Дата создания: {currentTask.dateCreated.toLocaleString()}</Typography>
      <Typography sx={{ mb: 2, color: getStatusColor(currentTask.status) }}>Статус: {STATUS_LABELS[currentTask.status]}</Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        {[0, 1, 2].map((statusValue) => {
          const color = getStatusColor(statusValue as Status)
          const active = currentTask.status === statusValue
          return (
            <Button
              key={statusValue}
              variant={active ? 'contained' : 'outlined'}
              onClick={() => onChangeStatus(statusValue as Status)}
              sx={active ? { backgroundColor: color, color: '#fff', '&:hover': { backgroundColor: color } } : { borderColor: color, color }}
            >
              {STATUS_LABELS[statusValue]}
            </Button>
          )
        })}
      </Stack>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button color="error" onClick={onDelete} variant="outlined">Удалить</Button>
        <Button variant="contained" onClick={() => nav('/board')}>Назад</Button>
      </Box>
    </Paper>
  )
}