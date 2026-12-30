let books = JSON.parse(localStorage.getItem("books")) || [
{ id: 1, title: "Let Us C", author: "Yashavant Kanetkar", issued: false },
{ id: 2, title: "Programming in Java", author: "E. Balagurusamy", issued: false },
{ id: 3, title: "Database System Concepts", author: "Silberschatz", issued: true }
];
const $ = (id) => document.getElementById(id);
function save() {
localStorage.setItem("books", JSON.stringify(books));
}
function createCell(text) {
const cell = document.createElement("td");
cell.textContent = text;
return cell;
}
function createButton(label, onClick) {
const button = document.createElement("button");
button.textContent = label;
button.onclick = onClick;
return button;
}
function showBooks() {
const query = $("search").value.toLowerCase();
$("bookList").innerHTML
books
.filter((b) => (b.title + " " + b.author).toLowerCase().includes(query))
.forEach((book) => {
const row = document.createElement("tr");
row.append(
createCell(book.id),
createCell(book.title),
createCell(book.author),
createCell(book.issued ? "Issued" : "Available")
);
const action = document.createElement("td");
const toggle = createButton(book.issued ? "Return" : "Issue", () => {
book.issued = !book.issued;
save();
showBooks();
});
const remove = createButton("Delete", () => {
books = books.filter((b) => b.id !== book.id);
save();
showBooks();
});
remove.className = "delete";
action.append(toggle, remove);
row.append(action);
$("bookList").append(row);
});
const issued = books.filter((b) => b.issued).length;
$("total").textContent = books.length;
$("issued").textContent = issued;
$("available").textContent = books.length - issued;
}
$("bookForm").onsubmit = (event) => {
event.preventDefault();
const title = $("title").value.trim();
const author = $("author").value.trim();
if (!title || !author) {
    $("message").textContent = "Please enter both title and author.";
return;
}
const id = books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1;
books.push({ id, title, author, issued: false });
save();
event.target.reset();
$("message").textContent = "Book added successfully.";
showBooks();
};
$("search").oninput = showBooks;
showBooks();