# React To-Do App – Assignment 3 Complete Solution

## Project Overview

This project is a React-based To-Do Application built using:

* React Functional Components
* useState Hook
* Props
* Event Handling
* CSS Styling

Features:

* Add new tasks
* Display tasks in list format
* Delete tasks
* Clean UI design
* Component-based structure

---

# Step 1: Create React Project

Open terminal and run:

```bash
npx create-react-app react-todo-app
cd react-todo-app
npm start
```

---

# Step 2: Project Structure

Inside `src` folder create this structure:

```text
src/
│
├── components/
│   ├── TodoInput.js
│   ├── TodoList.js
│   └── TodoItem.js
│
├── App.js
├── App.css
├── index.js
└── index.css
```

---

# Step 3: App.js

```javascript
import React, { useState } from 'react';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = (taskText) => {
    if (taskText.trim() === '') {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
    };

    setTasks([...tasks, newTask]);
  };

  // Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>React To-Do App</h1>

        <TodoInput addTask={addTask} />

        <TodoList tasks={tasks} deleteTask={deleteTask} />
      </div>
    </div>
  );
}

export default App;
```

---

# Step 4: TodoInput.js

```javascript
import React, { useState } from 'react';

function TodoInput({ addTask }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask(input);
    setInput('');
  };

  return (
    <form className="input-section" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default TodoInput;
```

---

# Step 5: TodoList.js

```javascript
import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ tasks, deleteTask }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p className="empty-message">No tasks available</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
```

---

# Step 6: TodoItem.js

```javascript
import React from 'react';

function TodoItem({ task, deleteTask }) {
  return (
    <li className="task-item">
      <span>{task.text}</span>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
```

---

# Step 7: App.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background-color: #f4f4f4;
}

.app-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.todo-box {
  background: white;
  width: 400px;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.todo-box h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.input-section input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
}

.input-section button {
  padding: 10px 15px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.input-section button:hover {
  background-color: #0056b3;
}

.task-list {
  list-style: none;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9f9f9;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 5px;
}

.task-item button {
  background-color: crimson;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
}

.task-item button:hover {
  background-color: darkred;
}

.empty-message {
  text-align: center;
  color: gray;
}
```

---

# Step 8: index.js

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

# Step 9: index.css

```css
body {
  margin: 0;
}
```

---

# React Concepts Used

## 1. Functional Components

Each file is a separate React functional component.

Example:

```javascript
function TodoItem() {
  return <div>Task</div>;
}
```

---

## 2. useState Hook

Used for state management.

```javascript
const [tasks, setTasks] = useState([]);
```

* `tasks` stores all tasks
* `setTasks` updates tasks

---

## 3. Props

Props are used to send data from parent to child components.

Example:

```javascript
<TodoInput addTask={addTask} />
```

---

## 4. Event Handling

### onChange

Tracks typing inside input field.

```javascript
onChange={(e) => setInput(e.target.value)}
```

### onClick

Used for delete button.

```javascript
onClick={() => deleteTask(task.id)}
```

### onSubmit

Used when form is submitted.

```javascript
<form onSubmit={handleSubmit}>
```

---

# Working Flow of Application

## Step-by-Step Flow

1. User types task in input field.
2. onChange updates input state.
3. User clicks Add button.
4. onSubmit triggers handleSubmit().
5. addTask() adds task into tasks array.
6. TodoList displays all tasks.
7. User clicks Delete button.
8. deleteTask() removes task from array.
9. UI updates automatically.

---

# Viva / Teacher Questions Preparation

## Q1: Why use React components?

Components make code reusable, organized, and maintainable.

## Q2: Why use useState?

useState allows functional components to store and update data dynamically.

## Q3: What are props?

Props are used to pass data from parent component to child component.

## Q4: Difference between state and props?

| State                    | Props              |
| ------------------------ | ------------------ |
| Managed inside component | Passed from parent |
| Mutable                  | Immutable          |
| Changes over time        | Read-only          |

## Q5: Why use key in map()?

React uses key to identify list items efficiently during rendering.

---

# How to Run Project

```bash
npm install
npm start
```

---

# Screenshot Requirement

After running project:

1. Add some tasks
2. Take screenshots
3. Include screenshots in assignment submission

Example tasks:

* Complete React assignment
* Study OS concepts
* Submit web project

---

# Common Mistakes

## 1. Forgetting export default

Wrong:

```javascript
function App() {}
```

Correct:

```javascript
export default App;
```

---

## 2. Not using key in map()

Wrong:

```javascript
tasks.map(task => <TodoItem />)
```

Correct:

```javascript
tasks.map(task => <TodoItem key={task.id} />)
```

---

## 3. Directly modifying state

Wrong:

```javascript
tasks.push(newTask)
```

Correct:

```javascript
setTasks([...tasks, newTask])
```

---

# README.md File

Create a file named `README.md` in your project folder and paste the following content:

````md
# React To-Do App

## Project Description
This is a simple React-based To-Do Application developed using React Functional Components and Hooks.

The application allows users to:
- Add tasks
- Display tasks
- Delete tasks

The project demonstrates core React concepts such as:
- Components
- Props
- useState Hook
- Event Handling
- JSX
- CSS Styling

---

## Technologies Used
- React JS
- Vite
- JavaScript
- CSS

---

## Project Structure

src/
│
├── components/
│   ├── TodoInput.jsx
│   ├── TodoList.jsx
│   └── TodoItem.jsx
│
├── App.jsx
├── App.css
├── main.jsx
└── index.css

---

## Features
- Add new tasks
- Delete existing tasks
- Responsive and clean UI
- Component-based architecture

---

## React Concepts Used

### Functional Components
Each UI part is created as a reusable component.

### useState Hook
Used for managing task data dynamically.

### Props
Used for communication between parent and child components.

### Event Handling
- onChange
- onClick
- onSubmit

---

## How to Run the Project

### Install Dependencies

```bash
npm install
````

### Run Development Server

```bash
npm run dev
```

---

## Output

The application displays a task manager interface where users can add and delete tasks dynamically.

---

## Author

bilalahmed642

Bilal Ahmed

```

---

# Final Output

Your app will:
- Add tasks
- Display tasks
- Delete tasks
- Use React functional components
- Use useState
- Use props
- Use event handling
- Have proper CSS styling

Assignment requirements completed successfully.

```
