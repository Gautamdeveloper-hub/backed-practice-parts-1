const express = require('express')
const app = express()
const port = 3000
 // set of ejs engine 
app.set("view engine", "ejs") 
//app.set("views", __dirname + "/views")

app.get('/', (req, res) => {
    let siteName ="Adidas"
    let arr =["hey",2 ,56]
    let searchText="Search Now"
//   res.send('Hello World gautam !
  res.render("index", { siteName: siteName, searchText: searchText , arr})
})
app.get('/blog:slug', (req, res) => {
    let blogTitle ="Adidas  why and when"
    let blogContent="Its a very good brand"
  res.render("blogPost",{ blogTitle:blogTitle , blogContent:blogContent})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})