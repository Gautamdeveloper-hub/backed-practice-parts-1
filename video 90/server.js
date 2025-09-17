const express = require('express')
const app = express()
const port =3000
const fs =require('fs')
const blog = require('./routes/blog')




// app.use(express.static("public")); // publicly accessable in broswer

//Middleware 1
app.use('/blog', blog)

app.use ((req,res, next)=>{
    fs.appendFileSync("log.txt",`${Date.now()} is a ${req.method}\n`)
    console.log(req.headers);
    req.gautam="gautam is good bhai";

    

   // console.log(`${Date.now()} is a ${req.method}`)
    // res.send("hacked by middleware 1")

    next() // passed to next middleware m2 
})

//middleware  2

app.use ((req,res, next)=>{
    console.log("m2")
      req.gautam="gautam i my bro";
    //   res.send("hacked by middleware 2")
    next()
})
app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.get('/home', (req, res) => {
  res.send('Hello home!')
})

app.get('/about', (req, res) => {
  res.send('Hello about!')
})

app.get('/contact', (req, res) => {
  res.send('Hello contact!'  +  req.gautam)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})