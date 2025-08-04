
const CategoryModel = require("../models/CategoryModel");
const { updateUserController } = require("./userController");

// create category
const CreateCategoryController = async (req, res) => {
    try {
        const { title, imageUrl } = req.body
        if (!title) {
            return res.status(500).send({
                success: false,
                message: "Please Provide All Category"
            });
        }
        const newcategory = new CategoryModel({ title, imageUrl })
        await newcategory.save()
        res.status(200).send({
            success: true,
            message: " Category Created Successfully",
            newcategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Create Category API",
            error
        });
    }
}

//get category
const GetAllCategoryController = async (req, res) => {
    try {
        const categories = await CategoryModel.find({})
        if (!categories) {
            res.status(404).send({
                success: false,
                message: "No Categories Found"
            });
        }
        res.status(200).send({
            success: true,
            message: "Successfully Get Categories",
            totalcategory: categories.length,
            categories
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In get all Category",
            error
        });
    }
}

//Update Category

const UpdateCategoryController = async (req, res) => {
    try {
        const { id } = req.params
        const { title, imageUrl } = req.body
        const updatecategory = await CategoryModel.findByIdAndUpdate(id, { title, imageUrl }, { new: true })
        await updatecategory.save();
        if (!updatecategory) {
            return res.status(500).send({
                success: false,
                message: "No Category Found"
            });
        }
        res.status(200).send({
            success: true,
            message: " Category Updated Successfully",
            updatecategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Update Category",
            error
        });
    }
}

//Delete Category

const DeleteCategoryController = async (req, res) => {
    try {
        const id = req.params.id
        console.log("category id:", id)
        if (!id) {
            return res.status(404).send({
                success: false,
                message: "Please Provide Category ID",
            });
        }
        const category = await CategoryModel.findById(id)
        if (!category) {
            res.status(404).send({
                success: false,
                message: "No Category Found"
            });
        }
        await CategoryModel.findByIdAndDelete(id)
        res.status(200).send({
            success: true,
            message: "Category Delete Successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Delete Category",
            error
        });
    }
}


module.exports = {
    CreateCategoryController,
    GetAllCategoryController,
    UpdateCategoryController,
    DeleteCategoryController
}