const resturantModel = require("../models/resturantModel");

//create resturant
const createresturantController = async (req, res) => {
    try {
        const {
            title,
            imageurl,
            foods,
            time,
            pickup,
            delivery,
            isopen,
            logourl,
            rating,
            ratingcount,
            coords
        } = req.body

        // validation 
        if (!title || !coords) {
            return res.status(500).send({
                success: false,
                message: "Please Provide All title field",
            });
        }
        const newResturant = new resturantModel({
            title,
            imageurl,
            foods,
            time,
            pickup,
            delivery,
            isopen,
            logourl,
            rating,
            ratingcount,
            coords,
        });

        await newResturant.save();
        res.status(200).send({
            success: true,
            message: "New restuarnt Created Succesfully",
            newResturant
        });

    } catch (error) {
        console.log(error),
            res.status(500).send({
                success: false,
                message: "Error In Create Resturant",
                error,
            });
    }
}

// get all Resturants
const getallResturants = async (req, res) => {
    try {
        const Resturants = await resturantModel.find({})
        if (!Resturants) {
            return res.status(500).send({
                success: false,
                message: "No Resturants available"
            });
        }
        res.status(200).send({
            success: true,
            totalCount: Resturants.length,
            Resturants
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: flase,
            message: "Error In Get All Resturants",
            error,
        });
    }
}

// get all resturants By Id

const getResturantById = async (req, res) => {
    try {
        const ResturantsId = req.params.id
        if (!ResturantsId) {
            res.status(500).send({
                success: false,
                message: "Invalid Please check Your Id"
            });
        }
        //find resturants 
        const Resturants = await resturantModel.findById(ResturantsId)
        if (!Resturants) {
            return res.status(404).send({
                success: false,
                message: "No Resturants Found"
            });
        }
        res.status(200).send({
            success: true,
            Resturants,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: flase,
            message: "Error In Get All Resturants By Id",
            error,
        });
    }
}

// delete resturant 
const deleteresturant = async (req, res) => {
    try {
        const resturantId = req.params.id
        if (!resturantId) {
            return res.status(404).send({
                success: false,
                message: "Please Provide Resturant ID"
            });
        }
        if (!resturantId) {
            res.status(404).send({
                success: false,
                message: "No Resturant FOund"
            });
        }
        await resturantModel.findByIdAndDelete(resturantId)
        res.status(200).send({
            success: true,
            message: "Resturant Deleted Successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Resturant API"
        });
    }
}



module.exports = { createresturantController, getallResturants, getResturantById, deleteresturant }