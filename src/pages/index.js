// Paste this entire file into your Next.js project at: ./pages/index.js
// If your project uses the "app/" router (Next 13+ with app directory) instead,
// paste into: ./app/page.jsx and change `export default function Home()` to a default
// React component export (the rest works the same).

import React, { useEffect, useState } from 'react';

export default function Home() {
  // Todo shape: { id, text, completed, createdAt }
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos_v1')) || [];
    } catch (e) {
      return [];
    }
  });

  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('todo'); // 'todo' or 'completed'
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    localStorage.setItem('todos_v1', JSON.stringify(todos));
  }, [todos]);

  // Create
  function addTodo(e) {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [newTodo, ...prev]);
    setInput('');
  }

  // Update
  function startEdit(todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }
  function saveEdit() {
    const text = editingText.trim();
    if (!text) return;
    setTodos(prev => prev.map(t => (t.id === editingId ? { ...t, text } : t)));
    setEditingId(null);
    setEditingText('');
  }
  function cancelEdit() {
    setEditingId(null);
    setEditingText('');
  }

  // Delete
  function deleteTodo(id) {
    if (!confirm('Delete this todo?')) return;
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  // Toggle complete
  function toggleComplete(id) {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  // Filter + Search
  const filtered = todos.filter(t => {
    if (tab === 'todo' && t.completed) return false;
    if (tab === 'completed' && !t.completed) return false;
    if (!search) return true;
    return t.text.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-4">Simple To‑Do App</h1>

        {/* Create form + Search */}
        <form onSubmit={addTodo} className="flex gap-3 mb-4">
          <input
            className="flex-1 rounded-lg border px-3 py-2 focus:outline-none focus:ring"
            placeholder="Add a new task and press Enter"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Add
          </button>
        </form>

        <div className="flex gap-3 items-center mb-4">
          <div className="flex rounded-lg bg-slate-100 p-1">
            <button
              onClick={() => setTab('todo')}
              className={`px-3 py-1 rounded-md ${tab === 'todo' ? 'bg-white shadow' : ''}`}
            >
              To Do
            </button>
            <button
              onClick={() => setTab('completed')}
              className={`px-3 py-1 rounded-md ${tab === 'completed' ? 'bg-white shadow' : ''}`}
            >
              Completed
            </button>
          </div>

          <input
            placeholder="Search tasks..."
            className="flex-1 rounded-lg border px-3 py-2"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* List */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center text-slate-500 py-8">No tasks found.</div>
          ) : (
            filtered.map(todo => (
              <div key={todo.id} className="flex items-center justify-between gap-3 border rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-5 h-5"
                  />

                  <div>
                    <div className={`text-sm ${todo.completed ? 'line-through text-slate-400' : ''}`}>
                      {editingId === todo.id ? (
                        <input
                          value={editingText}
                          onChange={e => setEditingText(e.target.value)}
                          className="rounded border px-2 py-1 w-72"
                        />
                      ) : (
                        todo.text
                      )}
                    </div>
                    <div className="text-xs text-slate-400">{new Date(todo.createdAt).toLocaleString()}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {editingId === todo.id ? (
                    <>
                      <button onClick={saveEdit} className="px-3 py-1 rounded bg-green-600 text-white">Save</button>
                      <button onClick={cancelEdit} className="px-3 py-1 rounded bg-slate-200">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(todo)} className="px-3 py-1 rounded bg-yellow-100">Edit</button>
                      <button onClick={() => deleteTodo(todo.id)} className="px-3 py-1 rounded bg-red-100">Delete</button>
                    </>
                  )}
                </div>

              </div>
            ))
          )}
        </div>

        {/* Small footer summary */}
        <div className="mt-6 text-sm text-slate-500">
          Showing <strong>{filtered.length}</strong> {tab === 'todo' ? 'pending' : 'completed'} task(s). Total: {todos.length}
        </div>
      </div>
    </div>
  );
}
