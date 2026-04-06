const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },

  video: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  instructions: {
    type: String,
    required: false,
  },
  calories: {
    type: Number,
    required: false,
  },
  available: {
    type: Boolean,
    default: true,
  }
}, {
  timestamps: true,
});

const foodModel = mongoose.model('food', foodSchema);
module.exports = foodModel;