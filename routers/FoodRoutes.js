const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const { FoodController, getFoodController, getAllFoodByIdController, getAllFoodByResturantController, UpdateFoodController, DeleteFoodController } = require('../controllers/FoodController')
const { route } = require('./testrouter')
const AdminMiddleware = require('../middleware/AdminMiddleware')

const router = express.Router()

//router
//create Food Router
router.post('/create', authMiddleware, FoodController)

//get All Food
router.get('/getFood', getFoodController)

//get All Food By ID
router.get('/getFood/:id', getAllFoodByIdController)


//get Food By Resturant
router.get('/getFoodByresturant/:id', getAllFoodByResturantController)

//Update Food
router.put('/UpdateFood/:id', UpdateFoodController)

//Delete Food
router.delete('/deleteFood/:id', DeleteFoodController)


module.exports = router