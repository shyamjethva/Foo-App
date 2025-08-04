const mongoose = require('mongoose')

    const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'user name is required']
    },
    email: {
        type: String,
        required: [true, 'email is required'],
        unique: true 
    },
    password: {
        type: String,
        required: [true, 'password is required']
    },
    address: {
        type: Array,
    },
    phono: {
        type: String,
        required: [true, 'phone number is required']
    },
    usertype: {
        type: String,
        required: [true, 'user type is required'],
        default: 'client',
        enum:['client' , 'admin' , 'vendor' , 'drivers']
    },
   /*  profile: {
        type: String,
        default: // image url
    }, */
    answer: {
        type: String,
        require: [true, "Answer is required"]
    }
},


{timestamps:true})

module.exports = mongoose.model('User',UserSchema);
