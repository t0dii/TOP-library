const myLibrary = [];

function Book(title, author, pages, read, id) {
  //constructor
  if (!new.target) { 
    throw Error("You must use the 'new' operator to call the constructor")
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id; 
  const newId = crypto.randomUUID();
  
  this.info = function () {
    const readStatus = this.read ? "already read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}, ${this.id}`;
  };
}

function addBookToLibrary(title, author, pages, read, id) {
  // take params, create a book then store it in the array
  const newBook = new Book(title, author, pages, read, id);
  myLibrary.push(newBook); 
}
