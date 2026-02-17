const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET;
const PORT = 5000;

function authenticate(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).send("Access Denied");

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.status(403).send("Invalid Token");
    req.user = user;
    next();
  });
}

app.post("api/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hashed],
    (err) => {
      if (err) return res.status(500).send("User exists");
      res.send("Registered Successfully");
    }
  );
});

app.post("api/login", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username=?", [username], async (err, result) => {
    if (result.length === 0) return res.status(400).send("User not found");

    const valid = await bcrypt.compare(password, result[0].password);
    if (!valid) return res.status(400).send("Invalid Password");

    const token = jwt.sign({ id: result[0].id }, SECRET);
    res.json({ token });
  });
});

app.get("api/cars", (req, res) => {
  db.query("SELECT * FROM cars", (err, results) => {
    res.json(results);
  });
});

app.post("/cart", authenticate, (req, res) => {
  const userId = req.user.id;
  const { car_id } = req.body;

  db.query(
    "INSERT INTO cart (user_id, car_id) VALUES (?, ?)",
    [userId, car_id],
    (err) => {
      if (err) return res.status(500).send("Error adding to cart");
      res.send("Added to cart");
    }
  );
});

app.listen(PORT, () => console.log("Server running on 5000"));

