import { Routes, Route, Navigate } from 'react-router-dom'
import { Container } from '@mui/material'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import CreateTask from './pages/CreateTask/CreateTask'
import TaskDetails from './pages/TaskDetails/TaskDetails'

function App() {
  return (
    <div>
      <Header />
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/board" replace />} />
          <Route path="/board" element={<Home />} />
          <Route path="/create" element={<CreateTask />} />
          <Route path="/task/:id" element={<TaskDetails />} />
        </Routes>
      </Container>
    </div>
  )
}

export default App
