import React, { useEffect, useState } from 'react';
import service from './service.js';
import './App.css';

// צבעים מתחלפים למשימות
const COLORS = ['#ff6b9d', '#ffb347', '#4ecdc4', '#a78bfa', '#5eb8ff', '#ffd93d'];

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const todos = await service.getTasks();
    setTodos(todos);
  }

  async function createTodo(e) {
    e.preventDefault();
    if (!newTodo.trim()) return; // לא מוסיפים משימה ריקה
    await service.addTask(newTodo.trim());
    setNewTodo("");
    await getTodos();
  }

  async function updateCompleted(todo, isComplete) {
    await service.setCompleted(todo.id, isComplete);
    await getTodos();
  }

  async function deleteTodo(id) {
    await service.deleteTask(id);
    await getTodos();
  }

  useEffect(() => {
    getTodos();
  }, []);

  // חישובים לפס ההתקדמות
  const doneCount = todos.filter(t => t.isComplete).length;
  const leftCount = todos.length - doneCount;
  const percent = todos.length ? Math.round((doneCount / todos.length) * 100) : 0;

  let message;
  if (todos.length === 0) message = "הרשימה ריקה";
  else if (leftCount === 0) message = "כל הכבוד! סיימת הכל 🎉";
  else if (leftCount === 1) message = "נשארה משימה אחת 🌟";
  else message = `נשארו ${leftCount} משימות`;

  // תאריך עברי
  const hebrewDate = new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(new Date());

  return (
    <div className="tt-page" dir="rtl">

      {/* קישוטים ברקע */}
      <div className="tt-deco" aria-hidden="true">
        <span className="tt-blob b1" />
        <span className="tt-blob b2" />
        <span className="tt-blob b3" />

        <span className="tt-emoji e1">🌈</span>
        <span className="tt-emoji e2">✨</span>
        <span className="tt-emoji e3">🎈</span>
        <span className="tt-emoji e4">⭐</span>
        <span className="tt-emoji e5">🌼</span>
        <span className="tt-emoji e6">🍭</span>

        <svg className="tt-doodle d1" viewBox="0 0 120 30">
          <polyline points="2,25 17,5 32,25 47,5 62,25 77,5 92,25 107,5 118,20"
            fill="none" stroke="#2d2a4a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg className="tt-doodle d2" viewBox="0 0 100 100">
          <path d="M50 8 L61 38 L93 39 L67 58 L77 90 L50 71 L23 90 L33 58 L7 39 L39 38 Z"
            fill="none" stroke="#ff6b9d" strokeWidth="5" strokeLinejoin="round" />
        </svg>
        <svg className="tt-doodle d3" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#a78bfa"
            strokeWidth="5" strokeDasharray="8 10" strokeLinecap="round" />
        </svg>
        <svg className="tt-doodle d4" viewBox="0 0 200 30">
          <path d="M5 15 Q 25 0, 45 15 T 85 15 T 125 15 T 165 15 T 195 15"
            fill="none" stroke="#4ecdc4" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>

      {/* הכרטיס */}
      <section className="tt-card">
        <span className="tt-tape" />

        <h1 className="tt-title">
          המשימות שלי <span className="tt-spark">✨</span>
        </h1>
        <svg className="tt-squiggle" viewBox="0 0 200 20">
          <path d="M5 12 Q 25 2, 45 12 T 85 12 T 125 12 T 165 12 T 195 12"
            fill="none" stroke="#ff6b9d" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <p className="tt-date">{hebrewDate}</p>

        <form className="tt-form" onSubmit={createTodo}>
          <input
            className="tt-input"
            placeholder="מה עושים היום? ✏️"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button className="tt-add" type="submit" title="הוספה">+</button>
        </form>

        {todos.length > 0 && (
          <div className="tt-progress">
            <div className="tt-progress-text">
              <span>{message}</span>
              <span>{percent}%</span>
            </div>
            <div className="tt-bar">
              <div className="tt-bar-fill" style={{ width: `${percent}%` }} />
            </div>
          </div>
        )}

        {todos.length === 0 ? (
          <div className="tt-empty">
            <span className="tt-empty-emoji">🎈</span>
            אין משימות כרגע – זמן לנוח ☕
          </div>
        ) : (
          <ul className="tt-list">
            {todos.map(todo => (
              <li
                key={todo.id}
                className={`tt-item ${todo.isComplete ? "done" : ""}`}
                style={{ '--c': COLORS[todo.id % COLORS.length] }}
              >
                <input
                  className="tt-check"
                  type="checkbox"
                  checked={!!todo.isComplete}
                  onChange={(e) => updateCompleted(todo, e.target.checked)}
                />
                <span className="tt-name">{todo.name}</span>
                <button className="tt-delete" onClick={() => deleteTodo(todo.id)} title="מחיקה">✕</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;