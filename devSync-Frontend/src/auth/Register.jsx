import { useState } from "react";
import './Register.css'
import Input from '../components/Input'
import Button from "../components/Button";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Register(){

    const [username, setuserName] = useState("");
    const [email , setEmail] = useState("");
    const [password  , setPassword] = useState("");
    const [role , setRole] = useState("User")

    const navigate = useNavigate();//To automatic redirect after registration

    async function handleRegister(e){
        e.preventdefault;
        const payload = {
            username,
            email,
            password,
            role
        };
        
        try{
            const res = await api.post("/auth/register",payload);
            console.log("Registration Successful", res.data);
            alert("Registration Successful 🎉! Please Login.");
            navigate("/login");
            

        }
        catch(err){
            console.error("Registration Failed", err);
            alert("Registration Failed ❌. Please try again.");
        }
    }
    return(
        <>
         <div className= "register-page">
            <h1>Register Here</h1>
            <div className = "register-container">
                <Input type="text" 
                placeholder="Enter Username"
                value={username}
                onChange={(e)=>setuserName(e.target.value)}
                />
                <Input type="email" 
                placeholder="Enter Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />
                <Input type="password" 
                placeholder="Create Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />
                

                 {/* Role - checkbox  */}
                <div className= "role-box">
                    <label>
                        <input type="radio"
                        value = "ADMIN"
                        checked = {role === "ADMIN"}
                        onChange= {(e)=> setRole(e.target.value)} />
                        ADMIN
                    </label>
                    <label>
                        <input type="radio"
                        value = "PROJECT_MANAGER"
                        checked = {role === "PROJECT_MANAGER"}
                        onChange= {(e)=> setRole(e.target.value)} />
                        PROJECT_MANAGER
                    </label>
                    <label>
                        <input type="radio"
                        value = "DEVELOPER"
                        checked = {role === "DEVELOPER"}
                        onChange= {(e)=> setRole(e.target.value)} />
                        DEVELOPER
                    </label>
                </div>
                <Button text = "Register"  onClick={handleRegister}/>
            </div>
         </div>
        </>
    )



}
export default Register;