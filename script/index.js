console.log(`Hello, World!`);

// ===== Library Array =====
let library = [];


// ===== Function: Add a Book =====
function addBook() {
    let title = prompt("Enter the book title:");
    let author = prompt("Enter the author:");
    let isReadInput = prompt("Have you read this book? (yes/no)");

    let isRead = isReadInput.toLowerCase() === "yes";

    let book = {
        title: title,
        author: author,
        isRead: isRead
    };

    library.push(book);
    alert("Book added successfully!");
}


// ===== Function: List All Books =====
function listBooks() {
    if (library.length === 0) {
        console.log("No books in your library yet.");
        return;
    }

    console.log("=== Your Books ===");
    library.forEach((book, index) => {
        console.log(
            `${index + 1}. ${book.title} by ${book.author} - ` +
            (book.isRead ? "Read" : "Not Read")
        );
    });
}


// ===== Function: Mark Book as Read =====
function markAsRead(title) {
    let found = library.find(book => book.title.toLowerCase() === title.toLowerCase());

    if (!found) {
        alert("Book not found!");
    } else {
        found.isRead = true;
        alert(`"${found.title}" marked as read!`);
    }
}


// ===== Simple Menu System Using prompt() and alert() =====
function showMenu() {
    let choice;

    do {
        choice = prompt(
            "Book Tracker Menu:\n" +
            "1. Add Book\n" +
            "2. List Books\n" +
            "3. Mark Book as Read\n" +
            "4. Exit\n\n" +
            "Enter your choice (1-4):"
        );

        switch (choice) {
            case "1":
                addBook();
                break;
            case "2":
                listBooks();
                break;
            case "3":
                let title = prompt("Enter the title of the book to mark as read:");
                markAsRead(title);
                break;
            case "4":
                alert("Goodbye!");
                break;
            default:
                alert("Invalid choice. Please enter 1, 2, 3, or 4.");
        }

    } while (choice !== "4");
}


// ===== Start the App =====
showMenu();
