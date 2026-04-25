import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { UserContext } from "../ContextApi/UserContext";

const AuthGuard = ()=>{
    //const userToken = localStorage.getItem("token");
    const {userToken} = useContext(UserContext);

    return(
        userToken ? <Outlet></Outlet> : <Navigate to='/login'></Navigate>
    )

}

export default AuthGuard;