console.log("Node server started running...");

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend
app.use("/static", express.static(path.join(__dirname, "frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// Load employees from JSON file
const DATA_FILE = "./employees.json";

function loadData() {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
}

function saveData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ----------------------
// CRUD: Get all employees
// ----------------------
app.get("/employees", (req, res) => {
    const employees = loadData();
    res.json(employees);
});

// ----------------------
// CRUD: Get one employee
// ----------------------
app.get("/employees/:id", (req, res) => {
    const employees = loadData();
    const emp = employees.find(e => e.id == req.params.id);

    if (!emp) return res.status(404).json({ message: "Employee not found" });

    res.json(emp);
});

// ----------------------
// CRUD: Create employee
// ----------------------
app.post("/employees", (req, res) => {
    const employees = loadData();

    const newEmployee = {
        id: employees.length + 1,
        ...req.body,
    };

    employees.push(newEmployee);
    saveData(employees);

    res.json(newEmployee);
});

// ----------------------
// CRUD: Update employee
// ----------------------
app.put("/employees/:id", (req, res) => {
    const employees = loadData();
    const id = parseInt(req.params.id);

    const index = employees.findIndex(e => e.id === id);
    if (index === -1)
        return res.status(404).json({ message: "Employee not found" });

    employees[index] = { id, ...req.body };
    saveData(employees);

    res.json(employees[index]);
});

// ----------------------
// CRUD: Delete employee
// ----------------------
app.delete("/employees/:id", (req, res) => {
    let employees = loadData();
    const id = parseInt(req.params.id);

    employees = employees.filter(e => e.id !== id);
    saveData(employees);

    res.json({ message: "Employee deleted" });
});

// ----------------------
// Start server
// ----------------------
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
