const express = require('express')
const mongoose = require('mongoose');
const Employee = require('./models/employee');
const app = express()
const port = 3000

mongoose.connect('mongodb://127.0.0.1:27017/company');

let getRandom = (arr) => {
    return arr[Math.floor(Math.random() * arr.length)];

}

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/generate', async (req, res) => {
    await Employee.deleteMany({}); 
    for (let index = 0; index < 10; index++) {
        let randomNames = ['Alice', 'Bob', 'Charlie', 'David', 'Eva', 'Frank', 'Grace', 'Hannah', 'Ian', 'Jane'];
        let randomCities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'];
        let randomLanguages = ['JavaScript', 'Python', 'Java', 'C#', 'Ruby', 'Go', 'PHP', 'C++', 'TypeScript', 'Swift'];    

        let emp = await Employee.create({
            name: getRandom(randomNames),
            salary: getRandom([50000, 60000, 70000, 80000, 90000, 100000]),
            language: getRandom(randomLanguages),
            city: getRandom(randomCities),
            isManager: (Math.random() < 0.3) ? true : false
        });
    }

    res.json({ success: true });
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
