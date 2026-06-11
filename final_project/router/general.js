const express = require('express');
let books = require("./booksdb.js");
const public_users = express.Router();



// Get the book list available in the shop
const getBooks = () => {
  return new Promise((resolve, reject) => {
    if (books) {
      resolve(books)
    } else {
      reject(new Error('No books available'))
    }
  })
}
public_users.get('/',async function (req, res) {
  try {
    const data = await getBooks();
    return res.status(200).json({data});
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

const getBooksByISBN = (isbn) => {
  return new Promise((resolve, reject) => {
    const book = books[isbn]
    if (book) {
      resolve(book)
    } else {
      reject(new Error('Book not found'))
    }
  })
}
  
// Get book details based on ISBN
public_users.get('/isbn/:isbn',async function (req, res) {
  //Write your code here
  const { isbn } = req.params;
  try {
    const book = await getBooksByISBN(isbn);
    return res.status(200).json({ message: "Book found", data: book });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

const getBooksByAuthor = (author) => {
  return new Promise((resolve, reject) => {
    const result = Object.values(books).filter(
      (book) => book.author.toLowerCase() === author.toLowerCase()
    );
    if (result.length > 0) {
      resolve(result);
    } else {
      reject(new Error('No books found for this author'));
    }
  });
};

// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
  const { author } = req.params;
  try {
    const result = await getBooksByAuthor(author);
    return res.status(200).json({ message: "Books found", data: result });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

const getBooksByTitle = (title) => {
  return new Promise((resolve, reject) => {
    const result = Object.values(books).filter(
      (book) => book.title.toLowerCase() === title.toLowerCase()
    );
    if (result.length > 0) {
      resolve(result);
    } else {
      reject(new Error('No books found for this title'));
    }
  });
};

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  const { title } = req.params;
  try {
    const result = await getBooksByTitle(title);
    return res.status(200).json({ message: "Books found", data: result });
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.general = public_users;
