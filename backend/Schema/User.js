const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        requuired: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum : ['user', 'admin'],
    },
    history:{
        type: Array,
        default: [],
        ref: 'Product',
    }
});

userSchema.methods.generateAuthToken = function() {
    const token = jwt.sign(
        { _id: this._id, email: this.email, name: this.name }, 
        process.env.JWT_SECRET || "mysecretkey",                
        { expiresIn: "1h" }                                   
    );
    return token;
};

module.exports = mongoose.model('User', userSchema);