import React, { useState, useEffect } from 'react';
import './TodoApp.css';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    if (editingText.trim() !== '') {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editingText.trim() } : todo
      ));
    }
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed);
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })));
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit(editingId);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="todo-app">
      <div className="container">
        <div className="todo-header">
          <h1>Todo Application</h1>
          <p>Organize your tasks and stay productive</p>
        </div>

        <div className="todo-container">
          <div className="todo-input-section">
            <div className="input-group">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="What needs to be done?"
                className="todo-input"
              />
              <button onClick={addTodo} className="btn btn-primary add-btn">
                Add Task
              </button>
            </div>
          </div>

          {todos.length > 0 && (
            <div className="todo-controls">
              <div className="todo-stats">
                <span className="stat">
                  Total: <strong>{todos.length}</strong>
                </span>
                <span className="stat">
                  Active: <strong>{activeTodosCount}</strong>
                </span>
                <span className="stat">
                  Completed: <strong>{completedTodosCount}</strong>
                </span>
              </div>

              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  All
                </button>
                <button
                  className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  Active
                </button>
                <button
                  className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed
                </button>
              </div>

              <div className="bulk-actions">
                {todos.length > 0 && (
                  <button onClick={toggleAll} className="btn btn-secondary">
                    {todos.every(todo => todo.completed) ? 'Uncheck All' : 'Check All'}
                  </button>
                )}
                {completedTodosCount > 0 && (
                  <button onClick={clearCompleted} className="btn btn-danger">
                    Clear Completed
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="todo-list">
            {filteredTodos.length === 0 ? (
              <div className="empty-state">
                {todos.length === 0 ? (
                  <>
                    <div className="empty-icon">📝</div>
                    <h3>No tasks yet</h3>
                    <p>Add your first task above to get started!</p>
                  </>
                ) : (
                  <>
                    <div className="empty-icon">🔍</div>
                    <h3>No {filter} tasks</h3>
                    <p>Try changing the filter or add new tasks.</p>
                  </>
                )}
              </div>
            ) : (
              filteredTodos.map(todo => (
                <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <div className="todo-checkbox">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="checkbox"
                    />
                  </div>

                  <div className="todo-content">
                    {editingId === todo.id ? (
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyPress={handleEditKeyPress}
                        onBlur={() => saveEdit(todo.id)}
                        className="edit-input"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="todo-text"
                        onDoubleClick={() => startEditing(todo.id, todo.text)}
                      >
                        {todo.text}
                      </span>
                    )}
                    <div className="todo-meta">
                      <span className="todo-date">
                        Created: {new Date(todo.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="todo-actions">
                    {editingId === todo.id ? (
                      <>
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="btn btn-success btn-sm"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="btn btn-secondary btn-sm"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(todo.id, todo.text)}
                          className="btn btn-secondary btn-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {todos.length > 0 && (
            <div className="todo-footer">
              <p>
                {activeTodosCount} of {todos.length} tasks remaining
              </p>
              <p className="storage-info">
                💾 Tasks are automatically saved to your browser's local storage
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
