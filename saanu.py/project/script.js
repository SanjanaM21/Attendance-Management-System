let rollNo = 1;
let chart;
function addStudent() {
    let studentName = document.getElementById("studentName").value;
    if (studentName.trim() === "") {
        alert("Enter Student Name");
        return;
    }
    let tableBody = document.querySelector("#attendanceTable tbody");
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${rollNo++}</td>
        <td>${studentName}</td>
        <td>
            <button class="status-btn present-btn"
                onclick="markPresent(this)">
                Present
            </button>
            <button class="status-btn absent-btn"
                onclick="markAbsent(this)">
                Absent
            </button>
        </td>`;
    tableBody.appendChild(row);
    document.getElementById("studentName").value = "";
    updateReport();
}
function markPresent(button) {
    button.parentElement.innerHTML =
        '<span class="present">Present</span>';
    updateReport();
}
function markAbsent(button) {
    button.parentElement.innerHTML =
        '<span class="absent">Absent</span>';
    updateReport();
}
function searchStudent() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let rows = document.querySelectorAll("#attendanceTable tbody tr");
    rows.forEach(row => {
        let name = row.cells[1].innerText.toLowerCase();
        if (name.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}
function updateReport() {
    let rows = document.querySelectorAll("#attendanceTable tbody tr");
    let total = rows.length;
    let present = 0;
    let absent = 0;
    rows.forEach(row => {
        let status = row.cells[2].innerText.trim();
        if (status === "Present") {
            present++;
        }
        if (status === "Absent") {
            absent++;
        }
    });
    document.getElementById("total").innerText = total;
    document.getElementById("presentCount").innerText = present;
    document.getElementById("absentCount").innerText = absent;
    updateChart();
}

function downloadCSV() {
    let csv = "Roll No,Name,Status\n";
    let rows = document.querySelectorAll("#attendanceTable tbody tr");
    rows.forEach(row => {
        let cols = row.querySelectorAll("td");
        csv +=
            cols[0].innerText + "," +
            cols[1].innerText + "," +
            cols[2].innerText + "\n";
    });
    let blob = new Blob([csv], {
        type: "text/csv"
    });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "attendance_report.csv";
    link.click();
}
let today=new Date();
document.getElementById("date").innerText="Date:"+today.toLocaleDateString();


function updateChart() {
    let present = parseInt(document.getElementById("presentCount").innerText);
    let absent = parseInt(document.getElementById("absentCount").innerText);

    let ctx = document.getElementById("attendanceChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                label: "Students",
                data: [present, absent],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}