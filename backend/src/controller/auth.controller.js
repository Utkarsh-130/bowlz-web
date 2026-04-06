const bcrypt= require('bcryptjs');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken')
const foodPartnerModel = require('../models/Foodpartner.model');
async function registerUser(req,res) {
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }
    const { email, password } = req.body;
    const fullName = req.body.fullName || req.body.name;
    
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "Missing required fields: fullName (or name), email, or password" });
    }
    
    const isUserexisting = await userModel.findOne({email});
    if(isUserexisting)return res.status(400).json({
        "message":"User already exists"
    })

    const hasher=  await bcrypt.hash(password,10);
    const user= await userModel.create({
        name: fullName,
        email,
        password:hasher
    })
    const token = jwt.sign({
        id:user._id,
    }, process.env.JWT_SECRET || "secret");

    res.cookie('token',token);
    res.status(201).json({
        "message":"User Created successfully",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.name
        }
    })
}

async function loginUser(req,res){
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }
    const{email,password}=req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Missing required fields: email or password" });
    }
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({
            "message":"Invalid User or password "
        });
    }
    const isPasswordCorrect = await bcrypt.compare(password,user.password);
    if(!isPasswordCorrect){
        return res.status(400).json({
            "message":"Invalid User or password "
        })
    }
    const token = jwt.sign({
        id:user._id, 
    }, process.env.JWT_SECRET || "secret");
    res.cookie('token',token);
    res.status(200).json({
        message: "User logged in successfully",
        user: { _id: user._id, email: user.email, fullName: user.name },
        token
    });
}
function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}
async function registerFoodPartner(req,res) {
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }
    const {name,contactName,email,password,phone,address,}= req.body;
    
    if (!name || !contactName || !email || !password || !phone || !address) {
        return res.status(400).json({ message: "Missing required fields for food partner registration" });
    }
    
    const isUserexisting = await foodPartnerModel.findOne({email});
    if(isUserexisting){
        return res.status(400).json({
            message: "Foodpartner already exists"
        });

    }
    const hashed= await bcrypt.hash(password,10);
    const foodPartner = await foodPartnerModel.create({
        name,
        contactName,
        phone,
        address,
        email,
        password:hashed

    });
    const token= jwt.sign({
        id:foodPartner._id,
    }, process.env.JWT_SECRET || "secret");
    res.cookie('token',token);
    res.status(201).json({
        message: "Foodpartner created successfully",
        foodPartner:{
            _id:foodPartner._id,
            email:foodPartner.email,
            name:foodPartner.name,
            contactName:foodPartner.contactName,
            phone:foodPartner.phone,
            address:foodPartner.address
        }
    });
}
async function loginFoodPartner(req,res){
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }
    const{email,password}=req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Missing required fields: email or password" });
    }
    const foodPartner = await foodPartnerModel.findOne({email});
    if(!foodPartner){
        return res.status(400).json({
            "message":"Invalid Foodpartner or password "
        });
    }
    const isPasswordCorrect = await bcrypt.compare(password,foodPartner.password);
    if(!isPasswordCorrect){
        return res.status(400).json({
            "message":"Invalid Foodpartner or password "
        })
    }
    const token = jwt.sign({
        id:foodPartner._id, 
    }, process.env.JWT_SECRET || "secret");
    res.cookie('token',token);
    res.status(200).json({
        message: "Foodpartner logged in successfully",
        foodPartner: { _id: foodPartner._id, email: foodPartner.email, name: foodPartner.name,contactName:foodPartner.contactName,phone:foodPartner.phone,address:foodPartner.address    },
        token
    });
}
function logoutFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner logged out successfully"
    });
}

module.exports = { registerUser ,loginUser,logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner};