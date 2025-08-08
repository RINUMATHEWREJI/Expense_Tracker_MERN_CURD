const Expense = require('../models/Expense.model');
const User = require('../models/User.model');

const getUsers = async(req,res)=>{
    try{
        const user = await User.find();
        return res.status(200).json({user});
    }
    catch(error){
        console.log("error",error.message);
        return res.status(400).json({error:'cannot fetch users'});
    }
};
const getUserExpenses = async(req,res)=>{
    try{    
        const expenses = await Expense.find({user:req.params.userId});
        return res.status(200).json({expenses});
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:'failed to fetch'});
    }
};

const deleteUsers = async(req,res)=>{
    try{
        await Expense.deleteMany({user:req.params.userId});
        await User.findByIdAndDelete(req.params.userId);
        return res.status(200).json({message:'delete succesfull'});
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:'delete failed'});
    }
};

module.exports = {getUsers,getUserExpenses,deleteUsers};