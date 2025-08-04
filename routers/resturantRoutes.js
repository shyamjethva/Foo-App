const express = require('express')

const authMiddleware = require('../middleware/authMiddleware');
const { route } = require('./testrouter');
const { createresturantController, getallResturants, getResturantById, deleteresturant } = require('../controllers/resturantController');




const router = express.Router()

//router
router.post('/create',authMiddleware, createresturantController)

//get all Resturants
router.get('/getResturants',getallResturants)

//get all Resturants By ID
router.get('/ResturantById/:id',getResturantById)

// delete resturant
router.delete('/deleteresturant/:id',deleteresturant)



module.exports = router