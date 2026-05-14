import React, { Component } from 'react';
import './index.css';

class TodoApp extends Component {
  state = {
    newTodo: '',
    todos: [
      { id: 1, text: 'Create your first todo', completed: false },
      { id: 2, text: 'Mark a task as complete', completed: true }
    ]
  }

  handleInputChange = event => {
    this.setState({ newTodo: event.target.value });
  }

  handleSubmit = event => {
    event.preventDefault();

    const text = this.state.newTodo.trim();

    if (text === '') {
      return;
    }

    this.setState(prevState => ({
      newTodo: '',
      todos: prevState.todos.concat({
        id: Date.now(),
        text,
        completed: false
      })
    }));
  }

  toggleTodo = id => {
    this.setState(prevState => ({
      todos: prevState.todos.map(todo => (
        todo.id === id
          ? Object.assign({}, todo, { completed: !todo.completed })
          : todo
      ))
    }));
  }

  deleteTodo = id => {
    this.setState(prevState => ({
      todos: prevState.todos.filter(todo => todo.id !== id)
    }));
  }

  clearCompleted = () => {
    this.setState(prevState => ({
      todos: prevState.todos.filter(todo => !todo.completed)
    }));
  }

  renderEmptyState() {
    return (
      <p className="TodoApp-empty">
        Your list is clear. Add a task above to get started.
      </p>
    );
  }

  renderTodo(todo) {
    return (
      <li
        className={todo.completed ? 'TodoApp-item TodoApp-item--completed' : 'TodoApp-item'}
        key={todo.id}
      >
        <label className="TodoApp-toggle">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => this.toggleTodo(todo.id)}
          />
          <span>{todo.text}</span>
        </label>
        <button
          className="TodoApp-delete"
          type="button"
          onClick={() => this.deleteTodo(todo.id)}
        >
          Delete
        </button>
      </li>
    );
  }

  render() {
    const { newTodo, todos } = this.state;
    const remainingCount = todos.filter(todo => !todo.completed).length;
    const completedCount = todos.length - remainingCount;

    return (
      <main className="TodoApp">
        <section className="TodoApp-card">
          <p className="TodoApp-eyebrow">Simple productivity</p>
          <h2>Todo List</h2>
          <p className="TodoApp-copy">
            Keep track of what needs doing, mark off finished tasks, and remove
            anything you no longer need.
          </p>

          <form className="TodoApp-form" onSubmit={this.handleSubmit}>
            <input
              aria-label="New todo"
              placeholder="Add a new task..."
              type="text"
              value={newTodo}
              onChange={this.handleInputChange}
            />
            <button type="submit">Add Todo</button>
          </form>

          <div className="TodoApp-summary">
            <span>{remainingCount} active</span>
            <span>{completedCount} completed</span>
          </div>

          {todos.length === 0 ? (
            this.renderEmptyState()
          ) : (
            <ul className="TodoApp-list">
              {todos.map(todo => this.renderTodo(todo))}
            </ul>
          )}

          {completedCount > 0 && (
            <button
              className="TodoApp-clear"
              type="button"
              onClick={this.clearCompleted}
            >
              Clear completed
            </button>
          )}
        </section>
      </main>
    );
  }
}

export default TodoApp;
