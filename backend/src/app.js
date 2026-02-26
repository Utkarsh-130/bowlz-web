const express= require('express');
const app = express();
const cookieparser= require('cookie-parser');
const authRouters = require('../src/router/auth.routes');
app.use(express.json())
app.use(cookieparser())
//as directly the data is not readable by the server so this middleware used 

app.get("/",(req,res)=>{
    res.send("Hello World");
})
app.use('/api/auth/user',authRouters);
module.exports = app;
