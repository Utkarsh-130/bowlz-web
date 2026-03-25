const mongoose = require('mongoose');
const foodModel = require('../models/Food.model');
const { uploadfile } = require('./service/storage.service');

const addFoodItem = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;

        let video = req.body.video;

        if (req.files && req.files.video) {
            const videoRes = await uploadfile(req.files.video[0].buffer, req.files.video[0].originalname);
            video = videoRes.url;
        }

        const missingFields = [];
        if (!name) missingFields.push('name');
        if (!description) missingFields.push('description');
        if (!price) missingFields.push('price');
    
        if (!category) missingFields.push('category');

        if (missingFields.length > 0) {
            return res.status(400).json({ message: `Missing required fields: ${missingFields.join(', ')}` });
        }

        const newFood = new foodModel({
            video,
            name,
            description,
            price: parseFloat(price),
            category,
         
        });

        await newFood.save();
        res.status(201).json({ message: "Food item added successfully", food: newFood });
    } catch (error) {
        res.status(500).json({ message: "Error adding food item", error: error.message });
    }
};

const getAllFoodItems = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.status(200).json({ foods });
    } catch (error) {
        res.status(500).json({ message: "Error fetching food items", error: error.message });
    }
};

const getFoodItemById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid food item ID format" });
        }

        const food = await foodModel.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ message: "Food item not found" });
        }
        res.status(200).json({ food });
    } catch (error) {
        res.status(500).json({ message: "Error fetching food item", error: error.message });
    }
};

// Update a food item
const updateFoodItem = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid food item ID format" });
        }

        // Filter out undefined fields so we don't accidentally overwrite existing data with nulls
        const updateData = {};
        const allowedFields = ['name', 'description', 'price', 'category', 'available', 'video'];
        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (req.files && req.files.video) {
            const videoRes = await uploadfile(req.files.video[0].buffer, req.files.video[0].originalname);
            updateData.video = videoRes.url;
        }

        const updatedFood = await foodModel.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

        if (!updatedFood) {
            return res.status(404).json({ message: "Food item not found" });
        }

        res.status(200).json({ message: "Food item updated successfully", food: updatedFood });
    } catch (error) {
        res.status(500).json({ message: "Error updating food item", error: error.message });
    }
};

// Delete a food item
const deleteFoodItem = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid food item ID format" });
        }

        const deletedFood = await foodModel.findByIdAndDelete(req.params.id);
        if (!deletedFood) {
            return res.status(404).json({ message: "Food item not found" });
        }
        res.status(200).json({ message: "Food item deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting food item", error: error.message });
    }
};

module.exports = {
    addFoodItem,
    getAllFoodItems,
    getFoodItemById,
    updateFoodItem,
    deleteFoodItem
};