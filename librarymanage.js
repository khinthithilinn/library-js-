let books;
if (localStorage.getItem("books") == null){
    books = [
      {id: "B001", title: "Python Basics", author: "John Smith", category: "Programming", year: 2024, totalQuantity: 10, borrowedQuantity: 0},
      {id: "B002", title: "HTML Guide", author: "David Brown", category: "Education", year: 2023, totalQuantity: 5, borrowedQuantity: 0},
      {id: "B003", title: "JavaScript Fundamentals", author: "Mark Lee", category: "Programming", year: 2025, totalQuantity: 8, borrowedQuantity: 0},
    ];
    localStorage.setItem("books", JSON.stringify(books));
}
else{
    books = JSON.parse(localStorage.getItem("books"));
}

let editIndex = -1;
function displayBooks(){
    let table = document.getElementById("bookTableBody");
    table.innerHTML = "";
    for (let i=0; i<books.length; i++){
        let available = books[i].totalQuantity - books[i].borrowedQuantity;
        let status = "Available";
        if (available <= 0){
            status = "Fully Borrowed";
        }
        table.innerHTML += `
        <tr>
        <td>${books[i].id}</td>
        <td>${books[i].title}</td>
        <td>${books[i].author}</td>
        <td>${books[i].category}</td>
        <td>${books[i].year}</td>
        <td>${books[i].totalQuantity}</td>
        <td class="borrowed">${books[i].borrowedQuantity}</td>
        <td class="available">${available}</td>
        <td>${status}</td>
        <td class="action-buttons">
        <button  onclick="editBook(${i})" title="Edit">\u{270F}\u{FE0F}</button>
        <button  onclick="deleteBook(${i})" title="Delete">\u{1F5D1}\u{FE0F}</button>
        <button  onclick="borrowBook(${i})" title="Borrow">\u{1F4E5}</button>
        <button  onclick="returnBook(${i})" title="Return">\u{1F4E4}</button>
        </td>
        `;
    }
    updateDashboard();
}

function updateDashboard() {
    let totalCopies = 0;
    let availableCopies = 0;
    let borrowedCopies = 0;
    
    for (let i=0; i < books.length; i++){
        totalCopies += books[i].totalQuantity;
        borrowedCopies += books[i].borrowedQuantity;
        availableCopies += books[i].totalQuantity - books[i].borrowedQuantity;
    }
    document.getElementById("totalBooks").innerHTML = books.length;
    document.getElementById("totalCopies").innerHTML = totalCopies;
    document.getElementById("availableCopies").innerHTML = availableCopies;
    document.getElementById("borrowedCopies").innerHTML = borrowedCopies;

}

function addBook() {
    let id = document.getElementById("bookId").value;
    let title = document.getElementById("bookTitle").value;
    let author = document.getElementById("author").value;
    let category = document.getElementById("category").value;
    let year = document.getElementById("year").value;
    let totalQuantity = document.getElementById("totalQuantity").value;

    if (id == "" || title == "" || author == "" || category =="" || year == "" || totalQuantity == "" ){
        alert("Please fill all fields.")
        return;
    }
    if (!Number.isInteger(Number(year))|| Number(year)<1000 || Number(year)>new Date().getFullYear()){
        alert("Please enter a valid publicated year.");
        return;
    }
    if(!Number.isInteger(Number(totalQuantity)) || Number(totalQuantity) <= 0){
        alert("Please enter a valid total quantity.");
        return;
    }
    
    for(let i=0; i<books.length; i++){
        if(books[i].id.toLowerCase() == id.toLowerCase()){
            alert("This Book ID already exists.");
            return;
        }
    }
    let newBook = {
        id: id,
        title: title,
        author: author,
        category: category,
        year: Number(year),
        totalQuantity: Number(totalQuantity),
        borrowedQuantity: 0
    };
    books.push(newBook);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
    clearForm();
    alert("Book added successfully.")
}

function updateBook(){
    if(editIndex == -1){
        alert("Please select a book to update.");
        return;
    }
    let title = document.getElementById("bookTitle").value;
    let author = document.getElementById("author").value;
    let category = document.getElementById("category").value;
    let year = document.getElementById("year").value;
    let totalQuantity = document.getElementById("totalQuantity").value;

    if(title == "" || author == "" || category =="" || year =="" || totalQuantity ==""){
        alert("Please fill all fields.");
        return;
    }
    if(!Number.isInteger(Number(year))|| Number(year) < 1000 || Number(year) > new Date().getFullYear()){
        alert("Please enter a valid publication year.");
        return;
    }
    if(!Number.isInteger(Number(totalQuantity)) || Number(totalQuantity) <= 0){
        alert("Please enter a valid total quantity.");
        return;
    }
    let borrowedQuantity = books[editIndex].borrowedQuantity;
    if(Number(totalQuantity) < borrowedQuantity){
        alert("Total quantity cannot be less than borrowed quantity.");
        return;

    }
    books[editIndex] = {
        id: books[editIndex].id,
        title: title,
        author: author,
        category: category,
        year: Number(year),
        totalQuantity: Number(totalQuantity),
        borrowedQuantity: borrowedQuantity
    };
    localStorage.setItem("books",JSON.stringify(books));
    displayBooks();
    clearForm();
    alert("Book updated successfully.");
}

function editBook(index) {
    document.getElementById("bookId").value = books[index].id;
    document.getElementById("bookTitle").value = books[index].title;
    document.getElementById("author").value = books[index].author;
    document.getElementById("category").value = books[index].category;
    document.getElementById("year").value = books[index].year;
    document.getElementById("totalQuantity").value = books[index].totalQuantity;
    document.getElementById("borrowedQuantity").value = books[index].borrowedQuantity;
    document.getElementById("bookId").readOnly = true;
    document.getElementById("addBtn").style.display = "none";
    document.getElementById("updateBtn").style.display = "inline-block";
    document.getElementById("cancelBtn").style.display = "inline-block";
    document.getElementById("formTitle").innerHTML = "Update Book";
    editIndex = index;
}

function deleteBook(index){
    if (books[index].borrowedQuantity > 0) {
        alert("This book cannot be deleted because some copies are still borrowed.");
        return;
    }

    let answer = confirm("Are you sure you want to delete this book?");
    if(answer == true) {
        books.splice(index, 1);
        localStorage.setItem("books", JSON.stringify(books));
        displayBooks();
        clearForm();
        alert("Book deleted successfully.")
    }
}

function borrowBook(index) {
    let available = books[index].totalQuantity - books[index].borrowedQuantity;
    if (available <= 0) {
        alert("No available copies of this book.");
        return;
    }

    let input = prompt("Enter borrow quantity:");
    if(input == null) {
        return;
    }

    let quantity = Number(input);
    if(quantity == "" || !Number.isInteger(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    if (quantity > available) {
        alert ("Not enough available copies.");
        return;
    }

    books[index].borrowedQuantity += quantity;
    localStorage.setItem("books",JSON.stringify(books));
    displayBooks();
    alert("Book borrowed successfully.");
}

function returnBook(index){
    if (books[index].borrowedQuantity <= 0){
        alert("There are no borrowed copies to return.")
        return;
    }
    let input = prompt("Enter return quantity:");
    if(input == null){
        return;
    }
    let quantity = Number(input);
    if(quantity == "" || !Number.isInteger(quantity) || quantity <= 0){
        alert("Please enter a valid quantity.");
        return;
    }
    if (quantity > books[index].borrowedQuantity){
        alert("Return quantity cannot exceed borrowed quantity.");
        return;
    }

    books[index].borrowedQuantity -= quantity;
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
    alert("Book returned successfully.");
}

function clearForm(){
    document.getElementById("bookForm").reset();
    document.getElementById("borrowedQuantity").value = 0;
    document.getElementById("bookId").readOnly = false;
    document.getElementById("addBtn").style.display = "inline-block";
    document.getElementById("updateBtn").style.display = "none";
    document.getElementById("cancelBtn").style.display = "none";
    document.getElementById("formTitle").innerHTML = "Add New Book";
    editIndex = -1;
}

displayBooks();