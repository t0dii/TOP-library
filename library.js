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

  //generates an unique id for each instance of book
  const newId = crypto.randomUUID();

  //Returns the values
  this.info = function () {
    const readStatus = this.read ? "already read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}, ${this.id}`;
  };
}

function addBookToLibrary(title, author, pages, read, id) {
  //Creates a new book obj. Dont put this value into param
  const newBook = new Book(title, author, pages, read, id);
  //Puts it into the array
  myLibrary.push(newBook);
}

function bookLoop() {
  //Loops through array and returns the book values into a page
  // Display the book into a card or table or whatever
  const myLibrary = ['1984', 'George Orwell', 328, false];
  myLibrary.forEach(i => {
    let tr = document.createElement('tr');
    Object.entries(i).forEach(value => {
      let td = document.createElement('td');
      td.innerHTML = value;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  }); 
  for (const element of myLibrary) {
    console.log(element);
  }
}
bookLoop();