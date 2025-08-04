const express = require('express')
const { userController, updateUserController, updatePasswordController, resetpasswordcontroller, deleteusercontroller } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const { route } = require('./testrouter');




const router = express.Router()

//router
//get user || GET

router.get('/getuser',authMiddleware,userController)

//update user

router.put('/updateuser',authMiddleware,updateUserController)

//password update
router.post('/updatepassword',authMiddleware,updatePasswordController)

//reset password
router.post('/resetpassword',authMiddleware,resetpasswordcontroller)

//delete user
router.delete('/deleteuser/:id',authMiddleware, deleteusercontroller)



module.exports = router