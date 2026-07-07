const students = [];

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("tableBody");
const summary = document.getElementById("summary");

function clearErrors() {
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });
}

function validateMarks(mark, errorId) {

    if (mark === "" || isNaN(mark) || mark < 0 || mark > 100) {
        document.getElementById(errorId).textContent =
            "Enter marks between 0 and 100";
        return false;
    }

    return true;
}

function calculateGrade(percentage) {

    if (percentage >= 90) {
        return "A";
    }
    else if (percentage >= 75) {
        return "B";
    }
    else if (percentage >= 60) {
        return "C";
    }
    else if (percentage >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

function renderTable() {

    tableBody.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.classList.add(
            student.status === "Pass" ? "pass" : "fail"
        );

        row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.className}</td>
        <td>${student.marks[0]}</td>
        <td>${student.marks[1]}</td>
        <td>${student.marks[2]}</td>
        <td>${student.marks[3]}</td>
        <td>${student.marks[4]}</td>
        <td>${student.total}</td>
        <td>${student.percentage}%</td>
        <td>${student.grade}</td>
        <td>${student.status}</td>
        `;

        tableBody.appendChild(row);
    });

    updateSummary();
}

function updateSummary() {

    if (students.length === 0) {
        summary.innerHTML = "<h3>No Students Added</h3>";
        return;
    }

    let totalPercentage = 0;

    let highest = students[0];
    let lowest = students[0];

    let grades = {
        A: 0,
        B: 0,
        C: 0,
        D: 0,
        F: 0
    };

    students.forEach(student => {

        totalPercentage += student.percentage;

        if (student.percentage > highest.percentage) {
            highest = student;
        }

        if (student.percentage < lowest.percentage) {
            lowest = student;
        }

        grades[student.grade]++;
    });

    const average =
        (totalPercentage / students.length).toFixed(2);

    summary.innerHTML = `
    <h3>Summary Statistics</h3>

    <p>Total Students : ${students.length}</p>

    <p>Class Average : ${average}%</p>

    <p>Highest Scorer : ${highest.name}
    (${highest.percentage}%)</p>

    <p>Lowest Scorer : ${lowest.name}
    (${lowest.percentage}%)</p>

    <p>
        Grade A : ${grades.A}<br>
        Grade B : ${grades.B}<br>
        Grade C : ${grades.C}<br>
        Grade D : ${grades.D}<br>
        Grade F : ${grades.F}
    </p>
    `;
}

form.addEventListener("submit", function (event) {

    event.preventDefault();

    clearErrors();

    const name =
        document.getElementById("name").value.trim();

    const className =
        document.getElementById("className").value;

    const math =
        document.getElementById("math").value;

    const science =
        document.getElementById("science").value;

    const english =
        document.getElementById("english").value;

    const history =
        document.getElementById("history").value;

    const computer =
        document.getElementById("computer").value;

    let valid = true;

    if (name.length < 2) {
        document.getElementById("nameError").textContent =
            "Name must contain at least 2 characters";
        valid = false;
    }

    valid &= validateMarks(math, "mathError");
    valid &= validateMarks(science, "scienceError");
    valid &= validateMarks(english, "englishError");
    valid &= validateMarks(history, "historyError");
    valid &= validateMarks(computer, "computerError");

    if (!valid) {
        return;
    }

    const marks = [
        Number(math),
        Number(science),
        Number(english),
        Number(history),
        Number(computer)
    ];

    const total =
        marks.reduce((sum, mark) => sum + mark, 0);

    const percentage =
        Number((total / 500 * 100).toFixed(2));

    const grade =
        calculateGrade(percentage);

    const status =
        percentage >= 50 ? "Pass" : "Fail";

    const student = {
        name,
        className,
        marks,
        total,
        percentage,
        grade,
        status
    };

    students.push(student);

    renderTable();

    form.reset();
});

document.getElementById("clearBtn")
    .addEventListener("click", () => {

        form.reset();
        clearErrors();
    });

document.getElementById("removeBtn")
    .addEventListener("click", () => {

        students.pop();
        renderTable();
    });