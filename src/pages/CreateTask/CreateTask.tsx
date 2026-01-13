import { useState } from 'react'
import { TextField, Button, Box, Paper, Typography } from '@mui/material'
import { useCreateTask } from '../../hooks/useTasks'
import { useNavigate } from 'react-router-dom'

export default function CreateTask() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const create = useCreateTask()
  const nav = useNavigate()

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    if (!title.trim()) return
    create.mutate({ title: title.trim(), description: description.trim() }, { onSuccess: () => nav('/board') })
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Создать задачу</Typography>
      <Box component="form" onSubmit={onSubmit} sx={{ display: 'grid', gap: 2 }}>
        <TextField label="Название" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <TextField label="Описание" value={description} onChange={(event) => setDescription(event.target.value)} multiline rows={4} />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button type="submit" variant="contained">Создать</Button>
          <Button variant="outlined" onClick={() => nav('/board')}>Отмена</Button>
        </Box>
      </Box>
    </Paper>
  )
}
