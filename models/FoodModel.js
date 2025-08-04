const mongoose = require('mongoose')

const FoodSchema = new mongoose.Schema({
    title: {
        type: String,
        require: [true, "Food Title Is Required"]
    },
    description: {
        type: String,
        require: [true, " Food Description is Requied"]
    },
    price: {
        type: String,
        require: [true, "Food Price Is Requied"]
    },
    imageUrl: {
        type: String,
        default: "imageurl"
    },
    FoodTags: {
        type: String
    },
    category: {
        type: String,
    },
    code: {
        type: String,
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    resturant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'resturant'
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },
    ratingcount: {
        type: String,

    }
},


    { timestamps: true })

module.exports = mongoose.model('Food', FoodSchema);
