import { useState,useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext";
import axios from 'axios';
function ExpenseForm(){

    const [title,setTitle] = useState("");
    const [amount,setAmount] = useState("");
    const [category,setCategory] = useState("");
    const {fetchExpenses} = useContext(ExpenseContext); 

    const API_URL = import.meta.env.VITE_API_URL;

    const handleButton = async()=>{

        try{
            await axios.post(`${API_URL}/expense`,{
                title,amount,category,
            });
            setTitle("");
            setAmount("");
            setCategory("");
            fetchExpenses();
        }
        catch(error){
            console.log('error: ',error.message);
        }
    }


    return(
        <>
        <div className="form-container">
            <input type="text" value={title} placeholder="title" onChange={(e)=>setTitle(e.target.value)}/>
            <input type="number" value={amount} placeholder="Amount" onChange={(e)=>setAmount(e.target.value)}/>
            <input type="text" value={category} placeholder="Category" onChange={(e)=>setCategory(e.target.value)}/>
            <button onClick={handleButton}>Add</button>
        </div>
        </>
    )
}

export default ExpenseForm