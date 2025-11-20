const express = require('express');
const app = express();
app.use(express.json());
const todosRoutes = require('./routes/todos');
app.use('/todos', todosRoutes);
app.get('/', (req, res) => {
  res.json({
    message: 'Todo API is running',
    endpoints: {
      'GET /todos': 'List all tasks',
      'POST /todos': 'Add a new task (body: { "task": "your task" })',
      'PATCH /todos/:id': 'Update task done status to true'
    }
  });
});
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.path}`
  });
});
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: 'Something went wrong!'
  });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/todos`);
});
