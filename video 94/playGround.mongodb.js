/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Select the database to use.
use('GeneralInfoDB');

// Insert a few documents into the generalInfo collection.
db.getCollection('docs').insertMany([
  {
    "name": "bimal",
    "work": "nothing",
    "age": 21
  },
  {
    "name": "suman",
    "work": "student",
    "age": 20
  },
  {
    "name": "rajan",
    "work": "developer",
    "age": 23
  },
  {
    "name": "priya",
    "work": "designer",
    "age": 22
  },
  {
    "name": "anish",
    "work": "teacher",
    "age": 27
  },
  {
    "name": "manish",
    "work": "engineer",
    "age": 25
  },
  {
    "name": "nisha",
    "work": "nurse",
    "age": 24
  },
  {
    "name": "arjun",
    "work": "student",
    "age": 19
  },
  {
    "name": "dipika",
    "work": "banker",
    "age": 26
  },
  {
    "name": "hari",
    "work": "driver",
    "age": 30
  }
]
);



// Print a message to the output window.
console.log(`Done inserting data`);

