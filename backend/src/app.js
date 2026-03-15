const express= require('express');
const app = express();
const cookieparser= require('cookie-parser');
const authRouters = require('../src/router/auth.routes');
const foodPartnerRouters = require('../src/router/foodpartner.routes');
app.use(express.json())
app.use(cookieparser())
//as directly the data is not readable by the server so this middleware used 

app.get("/",(req,res)=>{
    res.send("Hello World");
})
app.use('/api/auth/user',authRouters);
app.use('/api/food-partner', foodPartnerRouters);
module.exports = app;
