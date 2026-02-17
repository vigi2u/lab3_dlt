var express = require("express");
var app = express();
app.get("/", function (req, res) {
    res.send("Hello World!");
    });
app.listen(9000, ()=>console.log("starting listening on port 9000"));

app.get('/greeting', function(req, res) {
    res.send('Hello, welcome to my API!');
});

app.get('/date', function(req, res) {
    var time = new Date().toLocaleDateString();
    res.send('Hello, ' + req.params.name + '! Today is ' + time);
});

app.listen(9000, () => console.log('Server is running on port 9000'));

app.get('/square', function(req, res) {
    var number = parseInt(req.params.number);
    var square = number * number;
    res.send('The square of ' + "10" + ' is ' + "100");
});

let users = {
    1: { name: 'Alice', age: 30 },
    2: { name: 'Bob', age: 25 },
    3: { name: 'Charlie', age: 35 }
}
app.post('/users', function(req, res) {
    const newUser = req.body;
    const newId = Object.keys(users).length + 1;
    users[newId] = newUser;
    res.send('User added with ID: ' + newId);
});

app.get('/users/:id', function(req, res) {
    const id = req.params.id;
    const user = users[id];
    if (user) {
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

app.get("/users", (req, res) => {
  res.send(users);
});

// GET /users/:id
app.get("/users", (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).send("User not found");

  res.send(user);
});
// PUT /users/:id
app.put("/users", (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).send("User not found");

  user.name = req.body.name;
  user.age = req.body.age;

  res.send(user);
});

// Protected Route
app.get("/dashboard", verifyToken, (req, res) => {
  res.json({
    message: "Welcome Dashboard",
    user: req.user
  });
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server Security running on port ${PORT}`);
});
