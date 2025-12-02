const API_URL = "http://localhost:5000";
//const API_URL = "http://127.0.0.1:8000";   // ❌ wrong
   // ✅ correct


async function loadEmployees() {
    const res = await fetch(`${API_URL}/employees`);
    const data = await res.json();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    data.forEach(emp => {
        tbody.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.age}</td>
                <td>${emp.position}</td>
                <td>${emp.department}</td>
                <td>${emp.email}</td>
                <td class="actions">
                    <button onclick="editEmployee(${emp.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function submitForm() {
    const id = document.getElementById("emp-id").value;

    const employee = {
        name: document.getElementById("name").value,
        age: parseInt(document.getElementById("age").value),
        position: document.getElementById("position").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value
    };

    if (!employee.name || !employee.age) {
        console.log("Name and Age are required!");
        return;
    }

    if (id) {
        await fetch(`${API_URL}/employees/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });
        console.log("Employee updated");
    } else {
        await fetch(`${API_URL}/employees`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employee)
        });
        console.log("Employee added");
    }

    resetForm();
    loadEmployees();
}

async function editEmployee(id) {
    const res = await fetch(`${API_URL}/employees/${id}`);
    const emp = await res.json();

    document.getElementById("form-title").innerText = "Update Employee";
    document.getElementById("submit-btn").innerText = "Update";
    document.getElementById("emp-id").value = emp.id;

    document.getElementById("name").value = emp.name;
    document.getElementById("age").value = emp.age;
    document.getElementById("position").value = emp.position;
    document.getElementById("department").value = emp.department;
    document.getElementById("email").value = emp.email;
}

async function deleteEmployee(id) {
    await fetch(`${API_URL}/employees/${id}`, {
        method: "DELETE"
    });

    console.log("Employee deleted");
    loadEmployees();
}

function resetForm() {
    document.getElementById("form-title").innerText = "Add Employee";
    document.getElementById("submit-btn").innerText = "Add Employee";
    document.getElementById("emp-id").value = "";

    document.querySelectorAll("input").forEach(input => input.value = "");
}

loadEmployees();
