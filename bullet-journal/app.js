 const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


let goals = [];
let todos = [];
let habits = [];
let schedule = [];

app.get('/api/goals', (req, res) => res.json(goals));
app.post('/api/goals', (req, res) => {
  goals.push(req.body);
  res.json({ success: true });
});

app.get('/api/todos', (req, res) => res.json(todos));
app.post('/api/todos', (req, res) => {
  todos.push(req.body);
  res.json({ success: true });
});

app.get('/api/habits', (req, res) => res.json(habits));
app.post('/api/habits', (req, res) => {
  habits.push(req.body);
  res.json({ success: true });
});

app.get('/api/schedule', (req, res) => res.json(schedule));
app.post('/api/schedule', (req, res) => {
  schedule.push(req.body);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Bullet Journal app listening at http://localhost:${PORT}`);
});
