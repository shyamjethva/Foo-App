const usermodel = require("../models/usermodel");
const bcrypt = require('bcryptjs')

//find User
const userController = async (req, res) => {
    try {
        // find user
        const user = await usermodel.findOne({ _id: req.user.id })
        //validation
        if (!user) {
            returnres.status(500).send({
                success: false,
                message: "User NOt Found",
            })
        }
        //hide password
        user.password = undefined;

        res.status(200).send({
            success: true,
            message: "User Get Successfully",
            user
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Get User Data",
            error
        })
    }
};

// update user

const updateUserController = async (req, res) => {
    try {
        const user = await usermodel.findOne({ _id: req.user.id })
        //validation
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found"
            })
        }
        //update
        const { username, address, phono } = req.body
        if (username) user.username = username
        if (address) user.address = address
        if (phono) user.phono = phono

        //save user 
        await user.save()
        res.status(200).send({
            success: true,
            mesaasge: "User Update Sucessfull",
            user
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Erro In Update User",
            error
        })
    }
}


//update password
const updatePasswordController = async (req, res) => {
    try {
        const user = await usermodel.findOne({ _id: req.user.id });
        //validation
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found"
            })
        }

        // get data from user
        const { oldpassword, newpassword } = req.body;
        // console.log("old password",oldpassword);
        // console.log("new password",newpassword);

        if (!oldpassword || !newpassword) {
            res.status(500).send({
                success: false,
                message: "Please provide old password or new password",
            });
        }
        // check user password | compare password
        const ismatch = await bcrypt.compare(oldpassword, user.password);
        console.log("match", ismatch);
        if (!ismatch) {
            return res.status(500).send({
                success: false,
                message: "Invalid Old Password",
            });
        }

        // hashing password
        /*  var salt = bcrypt.genSaltSync(10); */
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
        await user.save();

        res.status(200).send({
            success: true,
            message: "Password Updated"
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Password Upadte"
        });
    }
};



// reset password
const resetpasswordcontroller = async (req, res) => {
    try {
        const { email, newpassword } = req.body;
        //validation
        if (!email || !newpassword) {
            return res.status(500).send({
                success: false,
                message: "Please Provide All Field"
            });
        }
        const user = await usermodel.findOne({ email })
        if (!user) {
            return res.status(500).send({
                success: false,
                message: "User Not Found Or Invalid Answer"
            });
        }
        const hashedPassword = await bcrypt.hash(newpassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.status(200).send({
            success: true,
            message: "Password Reset Successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).semd({
            success: false,
            message: "Error In Reset Password",
            error,
        });
    }
}

//delete user
const deleteusercontroller = async (req, res) => {
    try {
        await usermodel.findByIdAndDelete(req.params.id);
        return res.status(200).send({
            success: true,
            message: "Your Account Has been Deleted",
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Delete User",
            error,
        });
    }
};


module.exports = {
    userController,
    updateUserController,
    updatePasswordController,
    resetpasswordcontroller,
    deleteusercontroller
}