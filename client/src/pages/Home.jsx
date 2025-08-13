import { useContext } from "react"
import { AuthContext } from "../context/AuthConetxt"
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import { ExpenseContext } from "../context/ExpenseContext";
function Home(){
    const navigate = useNavigate();
    const {setToken} = useContext(AuthContext);
    const {expenses} = useContext(ExpenseContext);
    const handleLogout = ()=>{
        setToken(null);
        navigate('/');
    }
    const total = expenses.reduce((acc, expense) => acc + Number(expense.amount), 0);
    return(
        <>
        <div className="main-container">
            <h1>Expense Tracker</h1>
            <div className="logout-container">
                <button className="logout" onClick={handleLogout}>
                    Logout
                </button>
            </div>
            <div className="amount-container">
                <h2>Total amount: {total}</h2>
            </div>
            <ExpenseForm />
            <ExpenseList />
        </div>
        
        </>
    )
}

export default Home