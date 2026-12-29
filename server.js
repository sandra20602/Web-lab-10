const mongoose = require('mongoose');
const app = require('./app');
const Book = require('./Book');

const PORT = process.env.PORT || 5000;

const addBooks = async () => {
    const existingBooks = await Book.find();

    if (existingBooks.length === 0) {
        await Book.create([
            { id: 1, title: "Book1", author: "author1", year: 2000, available: true },
            { id: 2, title: "Book2", author: "author2", year: 2001, available: true },
            { id: 3, title: "Book3", author: "author3", year: 2002, available: false }
        ]);
        console.log("Books added successfully");
    } else {
        console.log("Books already exist");
    }
};

const databaseConnect = async () => {
    if (!process.env.MONGO_URI) {
        console.log("MONGO_URI not set, running without a database");
        return;
    }
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Successfull connection to MongoDB");
        await addBooks();
    } catch (error) {
        console.error(error);
    }
};

databaseConnect();

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started on port ${PORT}`);
});
