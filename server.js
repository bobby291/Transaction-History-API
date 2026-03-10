const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = 5000;

let transactions = [
    {
        id: 1,
        user: "Alice",
        amount: 200,
        type: "Credit",
        status: "Success"
    },
    {
        id: 2,
        user: "Bobb",
        amount: 150,
        type: "Debit",
        status: "Pending"
    },
    {
        id: 3,
        user: "John",
        amount: 500,
        type: "Credit",
        status: "Success"
    }
];

app.get("/api/transactions", (req, res) => {
    res.json(transactions);
});

app.post("/api/transactions", (req, res) => {
    const newTransaction = {
        id: transactions.length + 1,...req.body
    };
    transactions.push(newTransaction);
    res.json(newTransaction);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
