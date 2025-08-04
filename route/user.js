const express = require('express')
const User = require('./../model/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const route = express.Router()

route.get("/", async (req, res)=>{
    try{
        const data = await User.find()
        res.send(data)
    }
    catch(e){res.send(e)}
})

route.post("/register", async(req, res)=>{
    const {email, password} = req.body
   try{
     const user = await User.findOne({email})
    if(user){
        res.status(400).json('User already exists')
    }
    const hash = bcrypt.hashSync(password, 10)
    const newUser = new User({email, password: hash})
    await newUser.save()
    res.status(200).json(newUser)

   }
   catch(e){res.status(400).json(e)}
})


route.post('/login', async(req, res)=>{
    const {email, password} = req.body
   try{
     const user = await User.findOne({email})
    if(!user){
        res.status(400).json('User not exists')
    }
    const compare = bcrypt.compareSync(password, user.password)
    if(!compare){
        res.status(400).json('login or password incorrect')
    }
    const token = jwt.sign({id: user._id}, 'yellow', {expiresIn: "1h"})
    res.json({token})
    }catch(e){res.status(400).json(e)}
})




module.exports = route