const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(bodyParser.json());

// MongoDB Connection (replace with your URI)
const uri = 'mongodb+srv://msownerbest_db_user:SarFraz-321@cluster0.rpl32ro.mongodb.net/SMIT15';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch(err => console.error('❌ Error connecting to MongoDB:', err));

  
const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

// Create Model
const Todo = mongoose.model('Todo', todoSchema);


// 👉 Create TODO
app.post('/todos', async (req, res) => {
  try {
    const todo = new Todo(req.body); // { title: "Learn Node.js" }
    await todo.save();
    res.json({ message: '✅ Todo created successfully', todo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 Read All TODOs
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 Read Single TODO by ID
app.get('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 Update TODO
app.put('/todos/:id', async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedTodo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: '✅ Todo updated successfully', updatedTodo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 Delete TODO
app.delete('/todos/:id', async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: '✅ Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
