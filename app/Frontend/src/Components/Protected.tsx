import { getCurrentUser } from "aws-amplify/auth";
import { useEffect, useState, type JSX } from "react";
import { Navigate } from "react-router-dom";

interface props{
    children:JSX.Element
}

export default  function Protected({children}:props){

    const[user,setuser]=useState(false)
    const[loading,setloading]=useState(true)

    useEffect(()=>{
        async function checkuser() {
            try {
                await getCurrentUser()
                setuser(true)
            } catch (error) {
                setuser(false)
            }
            finally{
                setloading(false)
            }
            
        }
        checkuser()
    },[])
    if(loading){
        return <div>Loading.....</div>
    }
    return user?children:<Navigate to='/login' replace/>
}