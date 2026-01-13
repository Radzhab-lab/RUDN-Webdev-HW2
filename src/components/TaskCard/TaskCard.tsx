import { Card, CardContent, Typography, Box, Link } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import type { Task } from '../../types'
import { getStatusColor } from '../../utils/statusColors'

export default function TaskCard({ task }: { task: Task }) {
  return (
    <Card sx={{ mb: 1 }}>
      <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: getStatusColor(task.status) }} />
          <Link component={RouterLink} to={`/task/${task.id}`} underline="none">
            <Typography variant="subtitle2">#{task.id}</Typography>
          </Link>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="body1">{task.title}</Typography>
        </Box>
      </CardContent>
    </Card>
  )
}
