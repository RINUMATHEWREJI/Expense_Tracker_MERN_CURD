import { useState,useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {useNavigate} from 'react-router-dom';
import { AuthContext } from "../context/AuthConetxt";
function Login(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const API_URL = import.meta.env.VITE_API_URL;
    const {setToken} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async()=>{
        try{
            const res = await axios.post(`${API_URL}/auth/login`,{
                email,password
            }
            );
            localStorage.setItem('token',res.data.token);
            setToken(res.data.token);
            navigate('/');
        }
        catch(error){
            alert('login failed');
            console.log('error: ',error.message);
        }
    };
    return(
        <>
        <div className="login-container">
            <input type="email" value={email} placeholder="email" onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" value={password} placeholder="password" onChange={(e)=>setPassword(e.target.value)} />
            <button onClick = {handleLogin} >Login</button>
            <p>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
        </div>
        </> 
    )
}

export default Login