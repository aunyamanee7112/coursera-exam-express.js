const express = require('express');
let books = require("./booksdb.js");
const jwt = require('jsonwebtoken');
const regd_users = express.Router();

const secretKey = "your_secret_key" // In production, use an environment variable
let users = [{ username: "aun", password: "aun1234" }];
const isValid = (username) => { //returns boolean
  return users.find((user) => user.username === username)
}

const authenticatedUser = (username, password) => {
  return users.find(
    (user) =>
      user.username === username &&
      user.password === password
  )
}

regd_users.post('/login', (req, res) => {
  const { username, password } = req.body

  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: 'Invalid username or password' })
  }

  const token = jwt.sign({ username }, secretKey, { expiresIn: '1h' })

  req.session.authorization = { accessToken: token, username }

  return res.status(200).json({ message: `${username} You're logged in` })
})

regd_users.post('/register', (req, res) => {
  const { username, password } = req.body

  if (isValid(username)) {
    return res.status(409).json({ message: 'Username already exists' })
  }

  users.push({ username, password })
  return res.status(200).json({ message: 'User registered successfully' })
})


// review a book review
regd_users.put("/auth/review/:isbn", async (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;
  const username = req.session.authorization?.username;
  try {
    const book = await getBooksByISBN(isbn);
    if (!book.reviews) book.reviews = {};
    book.reviews[username] = review;
    return res.status(200).json({ message: "Review updated successfully", data: book.reviews });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

// delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  if (!books[isbn]) {
    return res.status(404).json({
      message: "Book not found"
    });
  }
  books[isbn].reviews = {};
  return res.status(200).json({ message: "Review deleted successfully" });
});


module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.authenticatedUser = authenticatedUser;
module.exports.users = users;
module.exports.secretKey = secretKey;
