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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
