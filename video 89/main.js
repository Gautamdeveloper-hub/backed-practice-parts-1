// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/home', (req, res) => {
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

const express = require('express')
const birds = require('./routes/blog')

const app = express()
const port =3000

app.use(express.static("public"));
app.use('/blog', blog)
app.get('/', (req, res) => {
  console.log('this  is a get request');
  
  res.send('Hello World22!')
})
app.post('/mypage',  (req, res) => {
  console.log("hey this a post request")
  res.send('this a is post request')
})
app.get('/api',  (req, res) => {
  res.send('a:2,b:3,c:4')
})
app.get('/index',  (req, res) => {
  console.log("hey this a index")
  res.send('this a is index')
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
