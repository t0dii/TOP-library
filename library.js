const myLibrary = [];
//This is for showing the button
const showBtn = document.getElementById("newBookButton"); 
//This is for the form id
const popUpForm = document.getElementById("popUpForm");
//This is for dialog id
const dialog = document.getElementById("newBookDialog"); 
//For displaying the value after box closed
const outputBox = document.querySelector("output");
//Confirm button
const confirmBtn = dialog.querySelector("#confirmBtn")

function Book(title, author, pages, read, id) {
  //constructor
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor")
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = Boolean(read);
  this.id = crypto.randomUUID();
  
  //Returns the values
  this.info = function () {
    const readStatus = this.read ? "already read" : "not read yet";
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}, ${this.id}`;
  };
}

Book.prototype.toggleStatus = function () { 
  this.read = !this.read; 
}

function addBookToLibrary(title, author, pages, read) {
  //Creates a new book obj. 
  const newBook = new Book(title, author, pages, read);
  //Puts it into the array
  myLibrary.push(newBook);

  console.log("Added:", newBook.info());
  console.log("Library now:", myLibrary); 
}

function bookLoop() {
  //Loops through array and returns the book values into a page
  // Display the book into a card or table or whatever
  let table = document.getElementById('book-list');
  table.innerHTML = '';
  for (const i of myLibrary) { 
    for (const prop in i) { 
      if (Object.prototype.hasOwnProperty.call(i, prop) && typeof i[prop] != 'function') { 
        var item = document.createElement("DIV"); 
        item.classList.add(prop);
        item.innerHTML = i[prop]; 
        table.appendChild(item);
      }
    }
    //This is for the delete button
    var remove = document.createElement('button'); 
    remove.classList.add('remove');
    remove.innerHTML = 'X';
    remove.addEventListener('click', () => deleteButton(i.id)); 
    table.appendChild(remove); 

    //This is for the status change button
    var status = document.createElement("button"); 
    status.textContent = 'change'; 
    status.addEventListener('click', () => changeStatus(i.id));
    table.appendChild(status);
  }
}
function changeStatus(id) { 
  var findBook = myLibrary.find((element) => element.id === id);
  findBook.toggleStatus();
  bookLoop();
}

function deleteButton(id) { 
  var index = myLibrary.findIndex((element) => element.id === id);  
  myLibrary.splice(index, 1); 
  bookLoop(); 
}

showBtn.addEventListener("click", () => {
  dialog.showModal(); 
}); 

confirmBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const title = dialog.querySelector("#title").value; 
  const author = dialog.querySelector("#author").value; 
  const pages = dialog.querySelector("#pages").value;
  const read = dialog.querySelector("#readOption").checked;
  
  addBookToLibrary(title, author, pages, read);
  bookLoop();
  dialog.close(); 
});

dialog.addEventListener("close", () => {
  outputBox.value = `${dialog.returnValue}`;
})
bookLoop();