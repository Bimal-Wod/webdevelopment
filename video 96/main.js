
import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/Todo.js";

let conn = await mongoose.connect("mongodb://localhost:27017/");
console.log("Connected to MongoDB");

const app = express()
const port = 3000

app.get('/', (req, res) => {
    const todo = new Todo({ name: "Sample Todo", desc: "This is a sample todo item", isDone: false, days: Math.floor(Math.random() * 10) });
    todo.save();
    res.send('Hello World!')
})
app.get('/a', async (req, res) => {
    const todo = await Todo.findOne({});
    console.log(todo);
    res.json(`title: ${todo.name}, desc: ${todo.desc}, days: ${todo.days}`)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})