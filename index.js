const express = require("express");
const app = express();
// const port = 3000;

require('dotenv').config();

app.get('', (req, res)=>{
    res.send("Hello Code...");
})
app.get("/instagram", (req,res)=>{
    res.send("Instagram Home")
})
app.get("/login", (req,res)=>{
    res.send("<h1> Please login to the application </h1>")
})
app.get("/youtube", (req, res)=>{
    res.send("<a href='https://www.youtube.com'>Open Youtube</a>")
})
app.listen(process.env.PORT, ()=>{
    console.log(`Sever is running on ${process.env.PORT}`);
    
})