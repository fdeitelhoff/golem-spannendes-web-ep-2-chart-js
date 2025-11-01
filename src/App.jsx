import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')

  const handleAddTodo = (e) => {
    e.preventDefault()
    if (inputValue.trim() !== '') {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }])
      setInputValue('')
    }
  }

  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="app">
      <div className="todo-container">
        <h1>📝 Meine Todo-Liste</h1>

        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Neue Aufgabe hinzufügen..."
            className="todo-input"
          />
          <button type="submit" className="add-button">
            Hinzufügen
          </button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="empty-state">Keine Aufgaben vorhanden. Füge eine neue hinzu!</li>
          ) : (
            todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="delete-button"
                >
                  🗑️
                </button>
              </li>
            ))
          )}
        </ul>

        {todos.length > 0 && (
          <div className="todo-stats">
            <span>Gesamt: {todos.length}</span>
            <span>Erledigt: {todos.filter(t => t.completed).length}</span>
            <span>Offen: {todos.filter(t => !t.completed).length}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
