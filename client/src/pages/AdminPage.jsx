import { useContext } from "react"
import { AuthContext } from "../context/AuthConetxt"
import { useNavigate } from "react-router-dom";
function AdminPage(){
    const navigate = useNavigate();
    const {setToken} = useContext(AuthContext);
    const handleLogout = ()=>{
        setToken(null);
        navigate('/');
    }
    return(
        
        <>
        <div className="admin-container" >
            <h2>Admin page</h2>
            <button onClick={handleLogout}>
            Logout
        </button>
        </div>
        </>
    )
}

export default AdminPage