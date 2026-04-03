const express = require('express');
const router = express.Router();
const foodController = require('../controller/food.controller');
const multer = require('multer');
const { authenticateUser } = require('../middleware/auth.middleware');

// Configure multer to save files in memory
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
const uploadFields = upload.fields([{ name: 'video', maxCount: 1 }]);

router.post('/', authenticateUser, uploadFields, foodController.addFoodItem);

router.get('/', foodController.getAllFoodItems);


router.get('/:id', foodController.getFoodItemById);


router.put('/:id', authenticateUser, uploadFields, foodController.updateFoodItem);


router.delete('/:id', authenticateUser, foodController.deleteFoodItem);

module.exports = router;