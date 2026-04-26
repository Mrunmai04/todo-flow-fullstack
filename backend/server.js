// ==========================================================
// Todo App — Express + MongoDB (Mongoose) backend
// ----------------------------------------------------------
// Endpoints:
//   GET    /todos        -> list all todos (newest first)
//   POST   /todos        -> create a new todo  { text }
//   PUT    /todos/:id    -> toggle the `completed` flag
//   DELETE /todos/:id    -> delete a todo by id
// ==========================================================

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// ---------- Config ----------
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todoapp';

// ---------- App setup ----------
const app = express();
app.use(cors());            // allow the frontend (different origin) to call us
app.use(express.json());    // parse JSON bodies

// ---------- Mongoose model ----------
const todoSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Todo text is required'],
    trim: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Todo = mongoose.model('Todo', todoSchema);

// ---------- Tiny helper to wrap async route handlers ----------
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ---------- Routes ----------

// Health check (handy when running locally)
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Todo API is running' });
});

// GET /todos — list all todos, newest first
app.get(
  '/todos',
  asyncHandler(async (req, res) => {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  })
);

// POST /todos — create a new todo
app.post(
  '/todos',
  asyncHandler(async (req, res) => {
    const { text } = req.body || {};

    if (!text || typeof text !== 'string' || !text.trim()) {
      return res
        .status(400)
        .json({ error: 'Field "text" is required and must be a non-empty string.' });
    }

    const todo = await Todo.create({ text: text.trim() });
    res.status(201).json(todo);
  })
);

// PUT /todos/:id — toggle the completed flag
app.put(
  '/todos/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid todo id.' });
    }

    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found.' });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json(todo);
  })
);

// DELETE /todos/:id — remove a todo
app.delete(
  '/todos/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid todo id.' });
    }

    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Todo not found.' });
    }

    res.json({ success: true, id });
  })
);

// ---------- 404 + error handlers ----------
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('[server error]', err);
  res.status(500).json({ error: 'Internal server error.' });
});

// ---------- Start the server ----------
async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`[mongo] connected to ${MONGO_URI}`);

    app.listen(PORT, () => {
      console.log(`[server] listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[fatal] failed to start server:', err);
    process.exit(1);
  }
}

start();
