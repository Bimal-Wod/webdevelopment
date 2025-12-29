use('CRUDdb');

console.log("Connected to CRUDdb database in MongoDB.");

db.createCollection("products");

// db.products.insertOne({
//     name: "Laptop",
//     price: 1200,
//     category: "Electronics",
//     stock: 30
// });

// db.products.insertMany([
//   {
//     "name": "Laptop",
//     "price": 1200,
//     "category": "Electronics",
//     "stock": 30
//   },
//   {
//     "name": "Smartphone",
//     "price": 800,
//     "category": "Electronics",
//     "stock": 50
//   },
//   {
//     "name": "Headphones",
//     "price": 150,
//     "category": "Electronics",
//     "stock": 100
//   },
//   {
//     "name": "Mechanical Keyboard",
//     "price": 90,
//     "category": "Electronics",
//     "stock": 40
//   },
//   {
//     "name": "Gaming Mouse",
//     "price": 60,
//     "category": "Electronics",
//     "stock": 70
//   },
//   {
//     "name": "Smartwatch",
//     "price": 250,
//     "category": "Electronics",
//     "stock": 25
//   },
//   {
//     "name": "Monitor 24 inch",
//     "price": 180,
//     "category": "Electronics",
//     "stock": 20
//   },
//   {
//     "name": "Bluetooth Speaker",
//     "price": 120,
//     "category": "Electronics",
//     "stock": 45
//   },
//   {
//     "name": "External Hard Drive",
//     "price": 100,
//     "category": "Electronics",
//     "stock": 60
//   },
//   {
//     "name": "Webcam",
//     "price": 70,
//     "category": "Electronics",
//     "stock": 35
//   }
// ]
// );

// let a = db.products.find({price: 1200});
// console.log(a.count());

// let b = db.products.findOne({price: 1200});
// console.log(b);

// update

// db.products.updateOne(
//     { name: "Laptop" },
//     {
//         $set: { price: 1100, stock: 25 }
//     }
// );
// db.products.updateMany(
//     { name: "Laptop" },
//     {
//         $set: { price: 1100, stock: 25 }
//     }
// );

// Delete

// db.products.deleteOne({ name: "Webcam" });

// db.products.deleteMany({ category: "Electronics" });


// operators


