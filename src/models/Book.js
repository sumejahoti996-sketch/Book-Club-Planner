class Book {
    constructor(title, author, genre, status = "Want to Read") {
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.status = status;
    }
}

module.exports = Book;
