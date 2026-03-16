const express = require('express');
const router = express.Router();
const foodController = require('../controller/food.controller');

router.post('/', foodController.addFoodItem);

router.get('/', foodController.getAllFoodItems);


router.get('/:id', foodController.getFoodItemById);


router.put('/:id', foodController.updateFoodItem);


router.delete('/:id', foodController.deleteFoodItem);

module.exports = router;