const express = require('express')
const User = require('../model/user')
const bcrypt = require('bcrypt')

//POST AN ADMIN (A USER) 

exports.login = async (req, res) =>{
    console.log("Login Request Body:", req.body); // Debugging log
    try{
        const {username, password} = req.body
        if(!username || !password){
            console.log("Missing username or password");
            return res.status(400).json ({message: "DEBUG: Missing username or password in request body", receivedBody: req.body})
        }
        const userExist = await User.findOne({username})
        if(!userExist){
            console.log("User not found");
            return res.status(400).json({message:"DEBUG: User not found in database. Did you run seed.js?"})
        }
         const passwordMatch = await bcrypt.compare(password, userExist.password)
            if(!passwordMatch){
                console.log("Password mismatch");
                return res.status(400).json({message: "DEBUG: Password mismatch. Check your seed password."})
            }
            res.json({succes: true, message: "Login Succesfully", token: "dummy-token-for-now"})

    }catch(error){
        console.error("Login Error:", error);
        res.status(500).json({message: 'Internal Server Error', error: error.message})
    }
}
