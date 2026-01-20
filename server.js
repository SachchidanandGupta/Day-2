const express = require('express');
const app = express(); // CREATE AN SERVER INSTANCE
app.get('/',(req,res)=> {
    res.send("Hello world!")
})
app.get('/about',(req,res)=>{
    res.send("about us page")
})
app.get('/home',(req,res)=>{
    res.send("you are at home page")
})
 app.listen(3000)// SERVER START