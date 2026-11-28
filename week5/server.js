const express = require("express");

const app = express();
const todoRouter = express.Router();
const TODOS = [
  { id: 1, title: "Read lecture notes", done: true, priority: "high" },
  { id: 2, title: "Create router", done: false, priority: "high" },
  { id: 3, title: "Test endpoints", done: false, priority: "medium" },
  { id: 4, title: "Update README", done: false, priority: "low" },
];

function validateTodo(req, res, next) {
  const { title, done = false, priority } = req.body ?? {};
  if (typeof title !== "string" || !title.trim() ||
      typeof done !== "boolean" || !["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({ error: "Provide a title, a boolean done, and a priority of low, medium, or high." });
  }
  res.locals.todo = { title: title.trim(), done, priority };
  next();
}

app.use(express.json());
app.use("/api/v1/todos", todoRouter);

todoRouter.get("/health", (req, res) => res.json({ status: "ok" }));
todoRouter.get("/", (req, res) => res.json(TODOS));
todoRouter.get("/:id", (req, res) => {
  const todo = TODOS.find((item) => String(item.id) === req.params.id);
  return todo ? res.json(todo) : res.status(404).json({ error: "Todo not found" });
});
todoRouter.post("/todos", validateTodo, (req, res) => {
  const todo = { id: TODOS.at(-1).id + 1, ...res.locals.todo };
  TODOS.push(todo);
  res.status(201).json(todo);
});

if (require.main === module) {
  app.listen(3000, () => console.log("Listening on http://localhost:3000"));
}

module.exports = app;
