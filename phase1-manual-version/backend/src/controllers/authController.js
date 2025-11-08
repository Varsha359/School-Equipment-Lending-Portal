const User = require("../models/User");
const {v4: uuidv4} = require("uuid");
const bcrypt = require("bcryptjs");


//Signup
exports.signup = async (req,res) =>{
    try{
        const {name, email, password, role} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "User already exists"});
        }

        const newUser = new User({name, email, password, role});
        await newUser.save();

        res.status(201).json({message: "User registered successfully"});
    } catch(err){
        console.error("Signup Error:", err);
        res.status(500).json({message: "Internal Server Error"});
    }
};

//Login
exports.login = async (req,res) =>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if (!user){
            return res.status(400).json({message: "User does not exist"});
        }

        const isMatch = await user.matchPassword(password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"})
        }

        //Simulated token
        user.token = uuidv4();
        await user.save();

        res.status(200).json({
            message: "Login Successfull",
            token: user.token,
            role: user.role,
            userId: user._id,
        })
    } catch(err){
        console.error("Login Error:", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

//Logout
exports.logout = async (req,res) =>{
    try{
        const {token} = req.body;
        const user = await User.findOne({token});
        if(!user){
            return res.status(400).json({message: "Invalid token"});
        }

        user.token = null;
        await user.save();
        res.status(200).json({message: "Logout Successful"});
    } catch (err){
        console.error("Logout Error:", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}

