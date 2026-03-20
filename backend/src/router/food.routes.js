const express = require('express');
const router = express.Router();
const foodController = require('../controller/food.controller');
const multer = require('multer');

// Configure multer to save files in the 'uploads/' directory
const upload = multer({ dest: 'uploads/' });

const uploadFields = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'video', maxCount: 1 }
]);

router.post('/', uploadFields, foodController.addFoodItem);

router.get('/', foodController.getAllFoodItems);


router.get('/:id', foodController.getFoodItemById);


router.put('/:id', uploadFields, foodController.updateFoodItem);


router.delete('/:id', foodController.deleteFoodItem);

module.exports = router;