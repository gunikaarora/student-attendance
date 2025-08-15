const dateInput = document.getElementById("date");
const subjectInput = document.getElementById("subject");
const statusInput = document.getElementById("status");
const addBtn = document.getElementById("add-btn");
const tableBody = document.getElementById("table-body");
const totalClassesEl = document.getElementById("total-classes");
const presentCountEl = document.getElementById("present-count");
const percentageEl = document.getElementById("percentage");
const downloadBtn = document.getElementById("download-btn");

let records = JSON.parse(localStorage.getItem("attendanceRecords")) || [];

function renderTable() {
    tableBody.innerHTML = "";
    let presentCount = 0;

    records.forEach((record, index) => {
        if (record.status === "Present") presentCount++;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${record.date}</td>
            <td>${record.subject}</td>
            <td>${record.status}</td>
            <td><button class="delete-btn" onclick="deleteRecord(${index})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });

    totalClassesEl.textContent = records.length;
    presentCountEl.textContent = presentCount;
    percentageEl.textContent = records.length ? ((presentCount / records.length) * 100).toFixed(2) + "%" : "0%";

    renderChart();
    localStorage.setItem("attendanceRecords", JSON.stringify(records));
}

function addRecord() {
    const date = dateInput.value;
    const subject = subjectInput.value;
    const status = statusInput.value;

    if (!date || !subject || !status) {
        alert("Please fill all fields");
        return;
    }

    records.push({ date, subject, status });
    renderTable();
    dateInput.value = "";
    subjectInput.value = "";
    statusInput.value = "";
}

function deleteRecord(index) {
    records.splice(index, 1);
    renderTable();
}

function renderChart() {
    const ctx = document.getElementById("attendanceChart").getContext("2d");
    const presentCount = records.filter(r => r.status === "Present").length;
    const absentCount = records.length - presentCount;

    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                data: [presentCount, absentCount],
                backgroundColor: ["#2ecc71", "#e74c3c"]
            }]
        }
    });
}

function downloadCSV() {
    let csvContent = "Date,Subject,Status\n";
    records.forEach(r => {
        csvContent += `${r.date},${r.subject},${r.status}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance_report.csv";
    a.click();
}

addBtn.addEventListener("click", addRecord);
downloadBtn.addEventListener("click", downloadCSV);
document.addEventListener("DOMContentLoaded", renderTable);
