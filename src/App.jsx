import Home from "./pages/Home"
import Notes from "./pages/Notes"
import Tasks from "./pages/Tasks"
import './App.css'
import NavBar from './components/NavBar'

function App() {
  

  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </>
  )
}

export default App
