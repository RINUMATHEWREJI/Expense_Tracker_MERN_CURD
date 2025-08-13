import { useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext"
import ExpenseItem from "./ExpenseItem";
function ExpenseList(){

const {expenses} = useContext(ExpenseContext);

    return(
        <>
            <div className="list-container" >
                <ol>
                {expenses.map((expense)=>(
                    <li key={expense._id} >
                        <ExpenseItem expense={expense}/>
                    </li>
                ))}
                </ol>
            </div>
        </>
    )
}

export default ExpenseList