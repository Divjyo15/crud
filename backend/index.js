const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let users = [];

app.use(express.static(path.join(__dirname, '../frontend')));   // agar frontend folder hai


app.get('/users', (req, res) => {
    res.json(users);
});

// Add user
app.post('/submit', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    users.push({ 
        id: Date.now(),
        name: name.trim(), 
        email: email.trim() 
    });

    res.json({ message: "User added successfully" });
});
app.delete('/delete/:id',(req,res)=>{
    const userId = parseInt(req.params.id);
    users = users.filter(user => user.id !== userId);
    res.json({ message: "User deleted successfully" });
})

app.put('/update/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    users[userIndex] = { ...users[userIndex], name: name.trim(), email: email.trim() };
    res.json({ message: "User updated successfully" });
});

app.listen(3000, () => {
    console.log('✅ Server running on http://localhost:3000');
});