

import { useState, useEffect, useContext } from 'react';

import { useNavigate } from "react-router-dom";

import { UserContext } from '../../ContextApi/UserContext';

//import axios from 'axios';

const Login = ()=>{

    const navigate = useNavigate();

    const { userToken, setUserToken } = useContext(UserContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showError, setShowError] = useState("");

    const formSubmit = async (e) => {
        e.preventDefault();
        const loginData = { email, password };
        //alert(JSON.stringify(loginData));

        const response = await fetch('http://localhost:4000/api/auth/login',
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            }
        );

        const data = await response.json();

        console.log(data.token);

        if(data.token){
            setUserToken(data.token);
        }else{
            setShowError("Invalid Credentials");
        }

        
        //localStorage.setItem("token", data.token);

    
    }

    useEffect(() => {
        if (userToken) {
            navigate("/dashboard")
        }
    }, )
    return(
        <>
        
        <div className="container">
            {userToken}
            <div className="row">
                <div className="col-sm-6">
                    {
                        showError ? <div className="alert alert-danger">{showError}</div> : null
                    }
                

                    <form onSubmit={formSubmit}>
                        <div className="form-group">
                            <label >Email</label>
                            <input onChange={(e) => setEmail(e.target.value)} className="form-control" type="email" name="email"></input>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input onChange={(e) => setPassword(e.target.value)} className="form-control" type="password" name="password"></input>
                        </div>

                        <div>
                            <button type="submit">Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        </>
    )

}

export default Login;