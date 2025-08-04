const express = require('express')
const mongoose = require('mongoose')
const userRoute = require('./route/user')

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/auth1')
.then(()=>{console.log('connected to db');})
.catch((e)=>{console.log(e);})

app.use("/user", userRoute)

app.listen(3000, console.log('server started on 3000 port'))