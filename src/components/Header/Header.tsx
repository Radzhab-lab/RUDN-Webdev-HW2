import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import TaskAltIcon from '@mui/icons-material/TaskAlt'
import { Link as RouterLink } from 'react-router-dom'

export default function Header() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TaskAltIcon />
          <Typography variant="h6" component="div">
            Доска задач
          </Typography>
        </Box>

        <Box>
          <Button color="inherit" component={RouterLink} to="/board">
            Колонки
          </Button>
          <Button color="inherit" component={RouterLink} to="/create">
            Создать
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
