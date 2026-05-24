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