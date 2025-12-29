const express = require('express')
const birds = require('./routes/birds')
const app = express()
const port = 3000
const fs = require('fs')

// app.use(express.static('public'))

app.use('/birds', birds)


app.use((req, res, next) => {
    fs.appendFileSync('logs.txt', `${Date.now()} Request URL: ${req.method} ${req.url}\n`)
    console.log('middleware first')
    // res.send('Response from first middleware')
    next()
})

app.use((req, res, next) => {
    console.log('middleware second')
    next()
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('About Page')
})

app.get('/contact', (req, res) => {
  res.send('Contact Page')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
