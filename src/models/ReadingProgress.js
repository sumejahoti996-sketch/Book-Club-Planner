class ReadingProgress {
    constructor(book, pagesRead, totalPages, startDate, lastUpdated) {
        this.book = book;
        this.pagesRead = pagesRead;
        this.totalPages = totalPages;
        this.startDate = startDate;
        this.lastUpdated = lastUpdated;
    }

    getProgressPercentage() {
        if (this.totalPages === 0) return 0;
        return Math.round((this.pagesRead / this.totalPages) * 100);
    }
}

module.exports = ReadingProgress;
