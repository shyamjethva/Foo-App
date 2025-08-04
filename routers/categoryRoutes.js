const express = require('express')
const authMiddleware = require('../middleware/authMiddleware')
const { CreateCategoryController, 
    GetAllCategoryController,
    UpdateCategoryController, 
    DeleteCategoryController } = require('../controllers/categoryController')



const router = express.Router()

//router
//create category
router.post('/create',authMiddleware, CreateCategoryController)

//get category
router.get('/getCategory',GetAllCategoryController)

//update category
router.put('/updatecategory/:id',UpdateCategoryController)

//Delete Category
router.delete('/deleteCategory/:id',authMiddleware,DeleteCategoryController)




module.exports = router