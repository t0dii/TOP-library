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
  this.id = crypto.randomUUID();

  //generates an unique id for each instance of book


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
  let table = document.getElementById('di-locations')
  for (const i of myLibrary) { 
    for (const prop in i) { 
      if (Object.prototype.hasOwnProperty.call(i, prop) && typeof i[prop] != 'function') { 
        var item = document.createElement("DIV"); 
        item.classList.add(prop);
        item.innerHTML = i[prop]; 
        table.appendChild(item);
      }
    }
  }
}
addBookToLibrary('1984', 'George Orwell', 382, false);
bookLoop();