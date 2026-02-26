const express= require('express');
const router = express.Router();
const authController = require('../controller/auth.controller');
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.get('/logout',  authController.logoutUser);
router.post('/foodpartner/register', authController.registerFoodPartner);
router.post('/foodpartner/login', authController.loginFoodPartner);
module.exports = router;
