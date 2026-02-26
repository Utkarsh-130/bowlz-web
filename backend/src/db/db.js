
const mongoose = require('mongoose');
const express = require('express');

function connectDB(){
 mongoose.connect("mongodb://localhost:27017/bowlz")
 .then(()=>{
    console.log("MongoDB connected")
 }).catch((err)=>{
    console.log(err)
 })
   
}
module.exports = connectDB;