import { useContext,useState } from "react"
import { ExpenseContext } from "../context/ExpenseContext"
import axios from "axios";
function ExpenseItem({expense}){
const {fetchExpenses} = useContext(ExpenseContext); 
const [isEditing,setIsEditing] = useState(false);
const [editTitle,setEdittitle] = useState("");
const [editAmount,setEditamount] = useState("");
const [editCategory,setEditCategory] = useState("");
const API_URL = import.meta.env.VITE_API_URL;
const handleEdit = ()=>{
    setEdittitle(expense.title);
    setEditamount(expense.amount);
    setEditCategory(expense.category);
    setIsEditing(true);
}

const handleSave = async() => {
    await axios.patch(`${API_URL}/expense/${expense._id}`,{
        title:editTitle,
        amount:editAmount,
        category:editCategory
    });
    fetchExpenses();
    setIsEditing(false);
    
};
const handleDelete = async()=>{
    await axios.delete(`${API_URL}/expense/${expense._id}`);
    fetchExpenses();
}

    return(
        <>
        {isEditing ? (
            <div className="edit-container">

        <input type="text" value={editTitle} placeholder="Enter Task" onChange={(e)=>setEdittitle(e.target.value)} />
        <input type="text" value={editAmount} placeholder="Enter Amount" onChange={(e)=>setEditamount(e.target.value)} />
        <input type="text" value={editCategory} placeholder="Enter Category" onChange={(e)=>setEditCategory(e.target.value)} />
        <button onClick={handleSave} disabled={!editTitle.trim()}>Save</button>
        <button onClick={()=>setIsEditing(false)} >Cancel</button>
        </div>
        ):(
            <div className="item-container" >
            <h2>{expense.title}</h2>
            <h3>{expense.amount}</h3>
            <h4>{expense.category}</h4>
            <button onClick={handleEdit} >edit</button>
            <button onClick={handleDelete} >delete</button>
        </div>
        )}
        </>
    
    )
}
export default ExpenseItem;