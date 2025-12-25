const express = require('express');
const User = require('../Schema/User');
const router = express.Router();
const bcrypt = require('bcrypt');
const auth = require('../middleware/authMiddleware');
//register route
router.post('/register', async (req,res)=>{
    const hashedPassword = await bcrypt.hash(req.body.password,10);
    const {name, email, password, role} = req.body;
    const newUser = new User({
        name,
        email,
        password:hashedPassword,
        role
    });
    newUser.save();
    res.status(201).json({message: 'User registered successfully'});
});

router.post('/login', async (req,res)=>{
    try{
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(404).json({message:"user not found"});
    }
    const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const token = user.generateAuthToken();

    res.status(200).json({message: 'User logged in successfully', token, user});
    }
    catch(err){
        res.status(500).json({message: 'Server error'});
    }
});

router.get('/allUsers', auth, async (req, res)=>{
    const users = await User.find();
    res.status(200).json(users);
});


//update user by id
router.put('/updateUser/:id', async (req, res)=>{
    const hashedPassword = await bcrypt.hash(req.body.password,10);
    const {id} = req.params;
    const {name, email, password, role} = req.body;
    const user = await User.findByIdAndUpdate(id)
    if(!user){
        return res.status(404).json({message:"User not found"});
    }
    user.name = name;
    user.email = email;
    user.password = hashedPassword;
    user.role = role;
    await user.save();
    res.status(200).json({message: 'User updated successfully', user});
});

module.exports = router;
