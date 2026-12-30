import express from "express";

const app = express();

app.use(express.json());

const users = [
  {
    username: "john",
    email: "john@example.com"
  }
];

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.post("/users", (req, res) => {
  const { username, email } = req.body ?? {};

  const validUsername =
    typeof username === "string" && username.trim().length > 0;
  const validEmail =
    typeof email === "string" &&
    email.trim().length > 0 &&
    email.includes("@");

  if (!validUsername || !validEmail) {
    return res.status(400).json({
      error: "username and email are required"
    });
  }

  const newUser = {
    username: username.trim(),
    email: email.trim(),
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  return res.status(201).json(newUser);
});

// Return malformed JSON errors as JSON as well.
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      error: "Invalid JSON in request body"
    });
  }

  return next(error);
});

export default app;
