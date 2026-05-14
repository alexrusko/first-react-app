import React, { Component } from 'react';
import './App.css';
import TodoApp from '../TodoApp';

class App extends Component {
  render() {
    return (
      <div className="App">
        <header className="App-header">
          <h1 className="App-title">Todo App</h1>
        </header>

        <TodoApp />
      </div>
    );
  }
}

export default App;
