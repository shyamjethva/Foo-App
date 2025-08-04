const mongoose = require('mongoose')

    const resturantSchema = new mongoose.Schema({
        title:{
            type:String,
            require:[true,"Resturant title is Required"]
        },
        imageurl:{
            type:String,
        },
        foods:{
            type:Array
    },
        time:{
            type:String,
        },
        pickup:{
            type:Boolean,
            default:true
        },
        delivery:{
            type:Boolean,
            default:true
        },
        isopen:{
            type:Boolean,
            default:true
        },
        logourl:{
            type:String
        },
        rating:{
            type:Number,
            default:1,
            min:1,
            Mmax:5
        },
        ratingcount:{
            type:String
        },
        coords:{
            id:{type:String},
            latitude:{type:Number},
            latitudeDelta:{type:Number},
            longitude:{type:Number},
            longitudeDelta:{type:Number},
            address:{type:String},
        },

},


{timestamps:true})

module.exports = mongoose.model('Resturant',resturantSchema);
