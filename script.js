
// Your JavaScript code goes here
const myLib = [];
function Book(name, author, pages) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
}
function addBookToLibrary(name, author, pages) {
    const newb = new Book(name, author, pages);
    myLib.push(newb);
}
addBookToLibrary("AYKMKC", "Ayush", 2);
console.log(myLib);
