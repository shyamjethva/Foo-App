const usermodel = require("../models/usermodel");
const bcrypt = require('bcryptjs');
const JWT = require('jsonwebtoken')
//Register
const registerController = async (req, res) => {
    try {
        const { username, email, password, phono, address } = req.body
        //validation
        if (!username || !email || !password || !phono || !address) {
            return res.status(500).send({
                success: false,
                message: 'Please provide all field'
            });
        }
        //check user
        const existing = await usermodel.findOne({ email })
        if (existing) {
            return res.status(500).send({
                success: false,
                message: 'Email already registerd login'
            })
        }

        //hashing password
        /* var salt = bcrypt.genSaltSync(10); */
        const hashedPassword = await bcrypt.hash(password, 10);
        //create new user
        const user = await usermodel.create({
            username,
            email,
            password: hashedPassword,
            phono,
            address
        });
        await user.save();

        res.status(201).send({
            success: true,
            message: 'Successfully Registerd',
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in Register'
        });
    }
};
//Login controller
const loginController = async (req, res) => {
    try {
        const { email, password } = req.body
        //validation
        if (!email || !password) {
            return res.status(500).send({
                success: false,
                message: "Please provide all Field"
            });
        }
        // check user
        const user = await usermodel.findOne({ email })
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User Not Found"
            })
        }

        //check password
        /* console.log("user fetched from DB",user);
        console.log("password from DB",user.password); */
        const match = await bcrypt.compare(password, user.password)
        if (!match) {
            return res.status(500).send({
                success: false,
                message: 'Invalid Credentials'
            });
        }

        //Token
        const token = JWT.sign(
            {
                email: user.email,
                password: req.body.password,
            },
            process.env.JWT_SECRET,
            { expiresIn: "100d" }
        );
        user.password = undefined;
        res.status(200).send({
            success: true,
            message: "Login Succesfully",
            token,
            user,

        })
    }
    catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Login API",
            error,
        });
    }
};



module.exports = { registerController, loginController }
