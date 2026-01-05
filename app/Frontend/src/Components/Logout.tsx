import { signOut } from "aws-amplify/auth"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom";


export default function Logout(){
    const navigate = useNavigate()
    useEffect(()=>{
        async function signout(){
                await signOut()
        }
       signout()
       navigate('/login')
    },[])

    return(
        <div>Logout</div>
    )
}