const OrderModel = require("../models/OrderModel");

//Place Order
const orderplaceController = async (req, res) => {

    try {
        const { cart } = req.body
        if (!cart) {
            return res.status(404).send({
                success: false,
                message: "Please Food Cart Or Payment Method",

            });
        }
        let total = 0
        //calculate Price
        cart.map((i) => {
            total += i.price
        });
        const neworder = new OrderModel({
            foods: cart,
            buyer: req.user.id
        });
        await neworder.save();
        res.status(201).send({
            success: true,
            message: "Order Placed Successfully",
            neworder
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Erro In Order Place API"
        });
    }
}

// Change Order Status 
const OrderStatusController = async (req, res) => {
    try {
        const OrderId = req.params.id
        if (!OrderId) {
            res.status(500).send({
                success: false,
                mesage: "Please Provide valid Order ID"
            });
        }
        const { status } = req.body
        const order = await OrderModel.findByIdAndUpdate(OrderId, { status }, { new: true })
        res.status(200).send({
            success: true,
            message: "Order Status Updated SUccessfully",

        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error In Order Status API",
            error
        });
    }
}


//cancle order
// Cancel Order
const cancelOrderController = async (req, res) => {
    try {
        const orderId = req.params.id;

        // Check if order exists
        const order = await OrderModel.findById(orderId);
        if (!order) {
            return res.status(404).send({
                success: false,
                message: "Order not found",
            });
        }

        // Optional: Only allow buyer to cancel their own order
        if (order.buyer.toString() !== req.user.id) {
            return res.status(401).send({
                success: false,
                message: "Unauthorized to cancel this order",
            });
        }

        // Cancel the order (delete or set status = cancelled)
        await OrderModel.findByIdAndDelete(orderId);

        return res.status(200).send({
            success: true,
            message: "Order cancelled successfully",
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in cancelling order",
        });
    }
};



module.exports = { orderplaceController, OrderStatusController, cancelOrderController }