const User = require('../models/User.model');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

const signup = async(req,res)=>{
    try{
        const user = new User(req.body);
        await user.save();
        return res.status(201).json({user});
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:'signup failed'});

    }
};
const login = async(req,res)=>{
    try{
        const user = await User.findOne({email:req.body.email});
        if(!user || !(await user.comparePassword(req.body.password))){
            return res.status(400).json({error:'invalid credentials'});
        }
        const token = jwt.sign({userId:user._id,role:user.role},JWT_SECRET,{expiresIn:'1d'});
        return res.status(200).json({token});
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:'login failed'});
    }
};    

module.exports = {signup,login};
    