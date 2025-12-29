const express = require('express')
const blog = require('./routes/blog')
const app = express()
const port = 3000




app.use(express.static('public'))
app.use('/blog', blog)

app.get('/', (req, res) => {
    console.log('GET request received')
  res.send('Hello World!')
})
app.post('/', (req, res) => {
    console.log('Second post request received')
  res.send('Hello World post!')
})
app.put('/', (req, res) => {
    console.log(' put request received')
  res.send('Hello World put!')
})
app.delete('/', (req, res) => {
    console.log('delete request received')
  res.send('Hello World delete!')
})

app.get('/index', (req, res) => {
    console.log('index request received')
  res.sendFile('template/index.html', { root: __dirname })
})
app.get('/api', (req, res) => {
    // console.log('index request received')
  res.json({a: 1, b: 2, c: 3})
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})