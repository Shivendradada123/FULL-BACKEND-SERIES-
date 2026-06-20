const express = require('express');

const app = express();


app.get("/", (req,res)=>{
    res.send("Hello Shivendra")
});

app.get("/about", (req,res)=>{
    res.send("hey i am Shivendra and i am PCM Student")
})




app.listen(3000, ()=>{
    console.log("server is running on Port 3000")
});