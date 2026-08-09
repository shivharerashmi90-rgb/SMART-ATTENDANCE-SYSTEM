function showMessage() {
    alert("Attendance system started successfully!");
}

function markAbsent(button) {
    let row = button.parentElement.parentElement;

    row.cells[4].textContent = "Absent";
    row.cells[4].className = "warning";

    button.disabled = true;
    button.textContent = "Marked";
}

function searchStudent() {
    let input = document.getElementById("search");
    let filter = input.value.toLowerCase();

    let rows = document
        .getElementById("studentTable")
        .getElementsByTagName("tr");

    for (let row of rows) {
        let name = row.cells[1].textContent.toLowerCase();

        row.style.display =
            name.includes(filter) ? "" : "none";
    }
}