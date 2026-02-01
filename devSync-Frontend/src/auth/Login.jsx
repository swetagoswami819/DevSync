import { useState } from "react";
import './Login.css';
import Input  from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { getUserFromToken } from "../utils/authUtils";

function Login(){
    const [username , setuserName] = useState("");
    const [password , setPassword] = useState("");

    const navigate = useNavigate();//To automatic redirect after login

    async function handleSubmit(e){
        e.preventDefault();
        
        const payload = {
            username,
            password
        };

        try{
            const res = await api.post("/auth/login", payload);
            const token = res.data;
            localStorage.setItem("token", token);
            

            const user = getUserFromToken();
            if(user){
                localStorage.setItem("roles" , JSON.stringify(user.roles));
            }
            console.log("Login Successful", res.data);
            alert("Login Successful 🎉! Welcome back.");
            navigate("/dashboard");

        }
        catch(err){
            console.log(err);
            alert("Login Failed ❌. Please try again.");
        }
    }

    return(
        <>
        <div className = "login-page">
            <h2>Login Here</h2>
            <div className ="login-container">

                <Input type="text" 
                placeholder="Enter Your Username" 
                value={username} 
                onChange={(e) => setuserName(e.target.value)} />

                <Input type="password"
                placeholder='Enter Your Password' 
                value = {password}
                onChange={(e) => setPassword(e.target.value)}/>
                
                <Button text="Submit" onClick={handleSubmit}/>
            </div>
            <p>Don't have account ?<a href="/register"> SignUp</a></p>

        </div>
        </>
    )

}

export default Login;