
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const {
    jwtAuthMiddleware,
    generateToken
} = require('../jwt');


// ======================================
// SIGNUP METHOD
// POST /user/signup
// ======================================

router.post('/signup', async (req, res) => {

    try {

        const data = req.body;

        // Create new user
        const newUser = new User(data);

        // Save new User in MongoDB
        const response = await newUser.save();

        console.log('data saved successfully');

        // Generate JWT token
        const payload = {
            id: response._id,
        };

        console.log(JSON.stringify(payload));
        const token = generateToken(payload);
        console.log("Token is :", token);

        res.status(200).json({
            response: response,
            token: token
        });

    } 
    
    catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});


// ======================================
// LOGIN METHOD
// POST /user/login
// ======================================

router.post('/login', async (req, res) => {

    try {
        //exreact aadharCardNumber and password from request body
        const { aadharCardNumber, password } = req.body;

        // Find user by AadharCardNumber
        const user = await User.findOne({ aadharCardNumber: aadharCardNumber });

        //If user does not exist or password does not match, return error
        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({error : 'Invaild username or password'});
        }

        //generate token
        const payload = {
            id: user.id,
        }
        const token = generateToken(payload);

        //return toekn as response 
        res.json({token})
    }
     catch (err) {

        console.log(err);

        res.status(500).json({
            error: 'Internal server error'
        });
    }
});



// ======================================
// Profile Route
// ======================================

router.get('/profile', jwtAuthMiddleware, async(req, res) => {
    try{
        const userData = req.user;

        const userId = userData.id;
        const user = await User.findByd(userId);

        res.status(200).json({user});


    }catch(err){
        console.error(err);
        res.status(500).json({ error : 'Internal Server Error'});

    }
})


// ======================================
// Password Chnage
// ======================================

router.put('/profile/password', jwtAuthMiddleware, async (req, res) => {
    try{
        const userId = req.user; // extract the id from the user
        const{currentPassword, newPassword} = req.body //extract the current and new password from the user body 

        //find the user by useerID
        const user = await User.findById(userID);

        //If  password does not match, return error
        if(!(await user.comparePassword(currentPassword))){
            return res.status(401).json({error : 'Invaild username or password'});
        }

        //update 
        user.password = newPassword;
        await user.save();

        console.log('password updated');
        res.status(200).json({message : "password updated"});

    }catch(err){

    }
})

module.exports = router;