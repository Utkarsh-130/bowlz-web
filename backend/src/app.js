const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express= require('express');
const app = express();
const cookieparser= require('cookie-parser');
const authRouters = require('./router/auth.routes');
const foodPartnerRouters = require('./router/foodpartner.routes');
const foodRouters = require('./router/food.routes');
const cors = require('cors');
// allowing cross origin requests
app.use(cors({origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true}));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieparser())
//as directly the data is not readable by the server so this middleware used 

app.get("/",(req,res)=>{
    res.send("Hello World");
})
app.use('/api/auth/user',authRouters);
app.use('/api/food-partner', foodPartnerRouters);
app.use('/api/food', foodRouters);
module.exports = app;
