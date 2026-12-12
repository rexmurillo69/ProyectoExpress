const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello Dulce Murillo 24040100')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})