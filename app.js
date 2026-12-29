const express = require('express');
const Book = require('./Book');
const app = express();

app.get('/api/health', (req, res) => {
    res.json({ status: "ok" });
});

app.get('/books', async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

app.get('/books/:id', async (req, res) => {
    const id = Number(req.params.id);

    const book = await Book.findOne({ id: id });

    if (book) {
        res.json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

module.exports = app;
