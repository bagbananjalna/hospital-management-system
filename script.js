
// Sidebar Toggle

function toggleMenu() {
    document.getElementById("sidebar")
        .classList.toggle("active");
}

// Search Patient

function searchPatient() {

    let input = document.getElementById("search")
        .value.toLowerCase();

    let table = document.getElementById("patientTable");
    let rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        let name = rows[i]
            .getElementsByTagName("td")[1];

        if (name) {
            let value = name.textContent.toLowerCase();

            rows[i].style.display =
                value.includes(input) ? "" : "none";
        }
    }
}

// Add New Patient

let patientId = 104;

document.getElementById("patientForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let disease = document.getElementById("disease").value;

    let table = document.getElementById("patientTable");

    let row = table.insertRow(-1);

    row.innerHTML = `
        <td>${patientId++}</td>
        <td></td>
        <td>${age}</td>
        <td>${gender}</td>
        <td></td>
    `;

    // Use textContent to safely insert user input
    row.cells[1].textContent = name;
    row.cells[4].textContent = disease;

    document.getElementById("patientCount").textContent =
        Number(document.getElementById("patientCount").textContent) + 1;

    this.reset();

    alert("Patient Added Successfully!");
});
