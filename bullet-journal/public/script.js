
const goalForm = document.getElementById('goal-form');
const goalInput = document.getElementById('goal-input');
const goalList = document.getElementById('goal-list');

goalForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (goalInput.value.trim()) {
    await fetch('/api/goals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: goalInput.value })
    });
    goalInput.value = '';
    loadGoals();
  }
});

async function loadGoals() {
  const res = await fetch('/api/goals');
  const data = await res.json();
  goalList.innerHTML = data.map(g => `<li>${g.text}</li>`).join('');
}
loadGoals();


const scheduleForm = document.getElementById('schedule-form');
const scheduleInput = document.getElementById('schedule-input');
const scheduleList = document.getElementById('schedule-list');

scheduleForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (scheduleInput.value.trim()) {
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: scheduleInput.value })
    });
    scheduleInput.value = '';
    loadSchedule();
  }
});

async function loadSchedule() {
  const res = await fetch('/api/schedule');
  const data = await res.json();
  scheduleList.innerHTML = data.map(s => `<li>${s.text}</li>`).join('');
}
loadSchedule();


const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

todoForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (todoInput.value.trim()) {
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: todoInput.value })
    });
    todoInput.value = '';
    loadTodos();
  }
});

async function loadTodos() {
  const res = await fetch('/api/todos');
  const data = await res.json();
  todoList.innerHTML = data.map(t => `<li>${t.text}</li>`).join('');
}
loadTodos();


const habitForm = document.getElementById('habit-form');
const habitInput = document.getElementById('habit-input');
const habitList = document.getElementById('habit-list');

habitForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (habitInput.value.trim()) {
    await fetch('/api/habits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: habitInput.value })
    });
    habitInput.value = '';
    loadHabits();
  }
});

async function loadHabits() {
  const res = await fetch('/api/habits');
  const data = await res.json();
  habitList.innerHTML = data.map(h => `<li>${h.text}</li>`).join('');
}
loadHabits();
