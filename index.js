const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const filePath = path.join(__dirname, "users.json");

function readUsers() {
  return JSON.parse(fs.readFileSync(filePath));
}

function writeUsers(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

/* ---- 1 ---- */

app.post("/user", (req, res) => {
  const { name, age, email } = req.body;
  const users = readUsers();

  const emailExists = users.find(u => u.email === email);
  if (emailExists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: Date.now(),
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ message: "User added", user: newUser });
});

/* ---- 2 ---- */

app.patch("/user/:id", (req, res) => {
  const { id } = req.params;
  const users = readUsers();

  const user = users.find(u => u.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, age, email } = req.body;
  if (name) user.name = name;
  if (age) user.age = age;
  if (email) user.email = email;

  writeUsers(users);
  res.json({ message: "User updated", user });
});

/* ---- 3 ---- */
app.delete("/user/:id", (req, res) => {
  const { id } = req.params;
  let users = readUsers();

  const newUsers = users.filter(u => u.id != id);
  if (users.length === newUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }

  writeUsers(newUsers);
  res.json({ message: "User deleted" });
});

/* ---- 4 ---- */
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;
  const users = readUsers();

  const result = users.filter(u => u.name === name);
  res.json(result);
});

/* ---- 5 ---- */
app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});

/* ---- 6 ---- */
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.age);
  const users = readUsers();

  const result = users.filter(u => u.age >= minAge);
  res.json(result);
});

/* ---- 7 ---- */
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  const users = readUsers();

  const user = users.find(u => u.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
