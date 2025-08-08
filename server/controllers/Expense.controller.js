const Expense = require('../models/Expense.model');

const createExpense = async(req,res)=>{
    try{
        const expense = await Expense.create({...req.body,user:req.userId});
        return res.status(201).json({expense});  
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:"invalid data"});
    }
};
const getExpense = async(req,res)=>{
    try{
        const expense = await Expense.find({user:req.userId});
        return res.status(200).json(expense);
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error:"no data found"});
    }
};
const updateExpense = async(req,res)=>{
    try{
        const {id} = req.params;
        const expense = await Expense.findByIdAndUpdate({_id:id,user:req.userId},req.body,{new:true});
        if(!expense){
            return res.status(400),json({error:'not found'});
        }
        return res.status(200).json(expense);
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error: 'cannot update'});
    }
};  
const deleteExpense = async(req,res)=>{
    try{
    const {id} = req.params;
    const expense = await Expense.findByIdAndDelete({_id:id,user:req.userId})
    if(!expense){
            return res.status(400),json({error:'not found'});
        }
        return res.status(200).json(expense);
    }
    catch(error){
        console.log("error: ",error.message);
        return res.status(400).json({error: 'cannot delete'});
    }
};

module.exports = {createExpense,getExpense,updateExpense,deleteExpense};