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

  //generates an unique id for each book
  const newId = crypto.randomUUID();

  //Returns the values
  this.info = function () {
    const readStatus = this.read ? "already read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}, ${this.id}`;
  };
}

function addBookToLibrary(title, author, pages, read, id) {
  //Creates a new book obj
  const newBook = new Book(title, author, pages, read, id);
  //Puts it into the array
  myLibrary.push(newBook); 
}
