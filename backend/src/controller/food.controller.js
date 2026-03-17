const mongoose = require('mongoose');
const foodModel = require('../models/Food.model');

// Create a new food item
const addFoodItem = async (req, res) => {
    try {
        const { name, description, price, image, category } = req.body;

        if (!name || !description || !price || !image || !category) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newFood = new foodModel({
            name,
            description,
            price,
            image,
            category
        });

        await newFood.save();
        res.status(201).json({ message: "Food item added successfully", food: newFood });
    } catch (error) {
        res.status(500).json({ message: "Error adding food item", error: error.message });
    }
};

// Get all food items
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
        const allowedFields = ['name', 'description', 'price', 'image', 'category', 'available'];
        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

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