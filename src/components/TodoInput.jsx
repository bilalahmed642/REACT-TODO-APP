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

      <button type="submit">
        Add
      </button>

    </form>
  );
}

export default TodoInput;