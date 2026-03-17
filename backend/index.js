import express from "express";
import cors from "cors";
import fs  from "fs"

const app = express();

app.use(express.json());
app.use(cors());
// dummy data

let users = parseInt(fs.readFileSync('users.json'));


// API
app.get("/users", (req, res) => {
    res.json(users);
});

app.post("/users", (req, res) => {
    const newUsers = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUsers)
    // Save to file
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.json(newUsers) 

});
const PORT =5000
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
})