const express = require('express')

const app = express() // server instance is create

app.get('/',(req,res)=>{
    res.send("this is Home page")
})

app.get('/about',(req,res)=>{
    res.send("this is About page")
})
app.listen(3000,()=>{ // server start
    console.log("Server start");
})