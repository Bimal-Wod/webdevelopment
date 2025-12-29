const express = require('express')
const app = express()
const port = 3000
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let siteName ="My Awesome Site";
    let searchText ="Search here...";
    let arr = ["hey",2,3,4,5,6,7,8,9];
    // <%- include(navbar); %> if you want to include navbar from another file
    
  res.render("index", {siteName: siteName, searchText: searchText, arr})
})
app.get('/blog/:slug', (req, res) => {
    let blogTitle ="Adidas";
    let blogContent ="this is blog content";
  res.render("blogpost", {title: blogTitle, content: blogContent})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})