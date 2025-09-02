// Exercises

// ------ Create Object ------

// although book is const, only the book pointer (say bp) *binding* is const. 
// the object bp points to is mutable, 
// but bp will always point to the same memory location
const book = {  
    title: "The Chamber of Secrets",
    author: "J.K. Rowling",
    pages: 352, 
    "current page": 300,
    read() {
        console.log(`Reading ${book.title} by ${book.author}.`),
        book["current page"]++;
    }
}
book.read();
book.read();
console.log(book["current page"]);

// ------ Modify & Delete Properties ------

book.genre = "Fantasy";
book.pages = 400    
delete book.title;
console.log(book);

// ------ Nested Object ------
movie = {
    title: "yay a movie",
    year: 2088,
    details: {
        director: "Alysa",
        cast: ["John", "Tim", "Rachel Adams"]
    }
}
console.log(`${movie.title} by ${movie.details.director} stars ${movie.details.cast.join(", ")}.`);
