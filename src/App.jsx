import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 Todo Redux App</h1>
        <p>Manage your tasks efficiently with Redux</p>
      </header>
      <main className="app-main">
        <AddTask />
        <ListTask />
      </main>
    </div>
  )
}

export default App
