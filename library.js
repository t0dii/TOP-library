const myLibrary = [];

function Book(title, author, pages, read) {
  //constructor
  if (!new.target) { 
    throw Error("You must use the 'new' operator to call the constructor")
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id; 
}

function addBookToLibrary(bookId, newBook, myLibrary) {
  // take params, create a book then store it in the array
  const bookId = self.crypto.randomUUID();
  const newBook = new Book(title, author, pages, read, id);
  myLibrary.push(newBook); 
  
  
  this.info = function () {
    const readStatus = this.read ? "already read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}, ${this.id}`;
  };
}
