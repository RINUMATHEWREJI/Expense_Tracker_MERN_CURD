import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {useNavigate} from 'react-router-dom';
function SignUp(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const API_URL = import.meta.env.VITE_API_URL;

    const handleSignup = async()=>{
        try{
            
        await axios.post(`${API_URL}/auth/signup`,{
            email, password
        });
        alert('signup successfull');
        navigate('/login');
        }
        catch(error){
            alert('signup failed');
            console.log('error: ',error.message);
        }
    };
    
    return(
        <>
        <div className="signup-container">
            <input type="email" value={email} placeholder="email" onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" value={password} placeholder="password" onChange={(e)=>setPassword(e.target.value)} />
            <button onClick = {handleSignup} >SignUp</button>
            <p>
          Don't have an account? <Link to="/login">Login</Link>
        </p>
        </div>
        </> 
    )
}

export default SignUp