const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define user Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    age: {
        type : Number,
        required : true
    },
    email : {
        type : String,
    },
    mobile : {
        type : String,
    },
    address : {
        type : String,
        reuired : true
    },
    aadharCardNumber: {
        type : Number,
        required : true,
        unique : true
    },
    password:{
        type : String,
        required : true
    },
    role: {
        type : String,
        enum: ['voter', 'admin'],
        default : 'voter'
    },
    isVoted: {
        type: Boolean,
        default : false
    }

});

// ======================================
// Allow only ONE admin in the database
// ======================================

userSchema.index(
    { role: 1 },
    {
        unique: true,
        partialFilterExpression: {
            role: 'admin'
        }
    }
);

userSchema.pre('save', async function () {
    const user = this;

    // Hash the password only if it has been modified or is new
    if (!user.isModified('password')) return;

    try {
        // Generate salt
        const salt = await bcrypt.genSalt(10);

        // Hash password
        const hashedPassword = await bcrypt.hash(user.password, salt);

        // Replace plain password with hashed password
        user.password = hashedPassword;

    } catch (err) {
        throw err;
    }
});
userSchema.methods.comparePassword = async function(candidatePassword){
    try{
        //use bycrypt to compare the provided password with the hashed password
        const isMatch = await bcrypt.compare(candidatePassword, this.password);
        return isMatch;

    }catch(err){
        throw err;
    }
}

const User = mongoose.model('User', userSchema);
module.exports = User;
