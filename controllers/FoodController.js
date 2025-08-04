//Create Food 

const FoodModel = require("../models/FoodModel");
const OrderModel = require("../models/OrderModel");

const FoodController = async (req, res) => {
    try {
        const {
            title,
            description,
            price,
            imageUrl,
            FoodTags,
            category,
            code,
            isAvailable,
            resturant,
            rating,
            ratingcount } = req.body

        if (!title || !description || !price || !resturant) {
            res.status(500).send({
                success: false,
                message: "Please Provide All Fields"
            });
        }
        const newFood = new FoodModel({
            title,
            description,
            price,
            imageUrl,
            FoodTags,
            category,
            code,
            isAvailable,
            resturant,
            rating,
            ratingcount
        });

        await newFood.save()
        res.status(200).send({
            success: true,
            message: "Food API Created Successfully",
            newFood
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Create Food API",
            error
        });
    }
}

//Get All Food 

const getFoodController = async (req, res) => {
    try {
        const foods = await FoodModel.find({})
        if (!foods) {
            res.status(404).send({
                success: false,
                message: "Food Item Is Not Found"
            });
        }
        res.status(200).send({
            success: true,
            message: "Food Item Get Successfully",
            totalFoods: foods.length,
            foods
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Get Food ApI"
        });
    }
}

//Get single  Food BY ID
const getAllFoodByIdController = async (req, res) => {
    try {
        const foodId = req.params.id
        if (!foodId) {
            return res.status(404).send({
                success: false,
                message: "Please Provide Id"
            });
        }
        const food = await FoodModel.findById(foodId)
        if (!food) {
            res.status(404).send({
                success: false,
                message: "No Food Found By Id"
            });
        }
        res.status(200).send({
            success: true,
            message: "Food Item Get By ID Successfully",
            food
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Get Food By ID",
            error
        });
    }
}

//Get ALl Food BY Resturant

const getAllFoodByResturantController = async (req, res) => {
    try {
        const ResturantId = req.params.id
        if (!ResturantId) {
            return res.status(404).send({
                success: false,
                message: "Please Provide Id"
            });
        }
        const food = await FoodModel.find({ resturant: ResturantId })
        if (!food) {
            res.status(404).send({
                success: false,
                message: "No Food Found By Resturant Id"
            });
        }
        res.status(200).send({
            success: true,
            message: "Food Item Get By Resturant Id Successfully",
            food
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Get Food By Resturant ID",
            error
        });
    }
}

//Update Food

const UpdateFoodController = async (req, res) => {
    try {
        const foodId = req.params.id
        if (!foodId) {
            res.status(404).send({
                success: false,
                message: "No Food Id Was FOund"
            });
        }
        const food = await FoodModel.findById(foodId)
        if (!food) {
            res.status(404).send({
                success: false,
                message: "No Food Found"
            });
        }
        const { title,
            description,
            price,
            imageUrl,
            FoodTags,
            category,
            code,
            isAvailable,
            resturant,
            rating,
            ratingcount } = req.body

        const upadteFood = await FoodModel.findByIdAndUpdate(foodId, {
            title,
            description,
            price,
            imageUrl,
            FoodTags,
            category,
            code,
            isAvailable,
            resturant,
            rating,
            ratingcount
        }, { new: true });

        res.status(200).send({
            success: true,
            message: "Food Item Was Upadate Successfully",
            upadteFood
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In updateFood API",
            error
        });
    }
}

//Delete Food 
const DeleteFoodController = async (req, res) => {
    try {
        const foodId = req.params.id
        if (!foodId) {
            return res.status(500).send({
                success: false,
                message: "Please Provide Food ID"
            });
        }
        const Food = await FoodModel.findById(foodId)
        if (!Food) {
            res.status(404).send({
                success: false,
                message: "No Food Was Found"
            });
        }
        await FoodModel.findByIdAndDelete(foodId)
        res.status(200).send({
            success: true,
            message: "Food Item Was Deleted Successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Delete Food API",
            error
        });
    }
}


module.exports = {
    FoodController,
    getFoodController,
    getAllFoodByIdController,
    getAllFoodByResturantController,
    UpdateFoodController,
    DeleteFoodController,
}