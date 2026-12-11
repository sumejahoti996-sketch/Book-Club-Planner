const Book = require("../models/Book");

class BookService {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
        return book;
    }

    getAllBooks() {
        return this.books;
    }

    findBook(title) {
        return this.books.find(
            book => book.title.toLowerCase() === title.toLowerCase()
        );
    }

    removeBook(title) {
        this.books = this.books.filter(
            book => book.title.toLowerCase() !== title.toLowerCase()
        );
    }
}

module.exports = BookService;
