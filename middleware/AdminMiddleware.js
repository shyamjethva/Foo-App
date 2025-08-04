const JWT = require('jsonwebtoken');
const usermodel = require('../models/usermodel');

module.exports = async(req,res,next) =>{
    try {
        const user = await usermodel.findById(req.user.id)
        if(user.usertype !== "admin")
        {
            return res.status(401).send({
                success:false,
                message:"Only Admin Access"
            });
        }
        else {
            next();
        }
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"UN-Authorized Access",
            error
        });
    }
};