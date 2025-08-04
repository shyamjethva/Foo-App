const mongoose = require('mongoose')

const OrdersSchema = new mongoose.Schema({
    foods: [
        {
            type: mongoose.Schema.Types.ObjectId,
            Ref: "Food"
        }
    ],
    payment: {},

    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    status: {
        type: String,
        enum: ['Preparing', 'Prepare', 'On the way', 'Order Deliverd'],
        default: "Preparing"
    },

},
    { timestamps: true })

module.exports = mongoose.model('Orders', OrdersSchema);
