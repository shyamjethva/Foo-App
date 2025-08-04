const mongoose = require('mongoose')

    const categorySchema = new mongoose.Schema({
        title:{
            type:String,
            require:[true,'category title is requied']
        },
        imageUrl:{
            type:String,
            // default:imgurl
        },


    },


{timestamps:true})

module.exports = mongoose.model('Category',categorySchema);
