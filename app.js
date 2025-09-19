// app.js

// 1️⃣ Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const app = express();

// 2️⃣ Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));


app.set('view engine', 'ejs');

// 3️⃣ MongoDB Connection
mongoose.connect('mongodb+srv://somyapal07:test1234@cluster0.ha7hwf9.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected ✅'))
.catch(err => console.error('MongoDB connection error ❌', err));

// 4️⃣ Define Task Schema
const taskSchema = new mongoose.Schema({
  title: String,
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  completed: { type: Boolean, default: false }
});

const Task = mongoose.model('Task', taskSchema);

// 5️⃣ Routes

// Show all tasks
app.get('/', async (req, res) => {
  const tasks = await Task.find({});
  res.render('index', { tasks });
});

// Add new task
app.post('/tasks', async (req, res) => {
  if (!req.body.title) {
    return res.send('<script>alert("Task title cannot be empty!"); window.location="/";</script>');
  }
  await Task.create({ title: req.body.title, priority: req.body.priority });
  res.redirect('/');
});

// Edit task
app.put('/tasks/:id', async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    priority: req.body.priority
  });
  res.send('<script>alert("Task updated successfully!"); window.location="/";</script>');
});

// Delete task
app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send('<script>alert("Task deleted successfully!"); window.location="/";</script>');
});

// Toggle completion
app.put('/tasks/:id/toggle', async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.redirect('/');
});

// 6️⃣ Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
