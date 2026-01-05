import {  getCurrentUser, signIn } from "aws-amplify/auth";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){

  useEffect(()=>{
    async function checkuser() {
      try {
        const res = await getCurrentUser();
      if(res){
        navigate('/')
      }
        
      } catch (error) {
        navigate('/login')
      }
      
    }
    checkuser()

  },[])

    const [username ,setusername] = useState("")
    const [password,setpassword] = useState("")
    const[error,seterror] = useState("")
    const[loading,setloading]= useState(false)
    const navigate = useNavigate()

    async function handleform(e:React.FormEvent) {
      e.preventDefault()
      try{
        setloading(true)
        const res = await signIn({
        username: username,
        password: password
      })
      navigate('/home')
      console.log("login successfull",res)
      }catch(err){
        setloading(false)
      seterror("Invalid Credentials!")
      console.log("login failed", err)
    }finally{
      setloading(false)
  
    }
  }



    return(
         <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
             <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm"
      >

            <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
            {error && (
              <p className="text-red-500 text-sm text-center mb-4">{error}</p>
            )}
            <form onSubmit={handleform}  className="space-y-4 " >
                <div>
                  <label className="block text-sm mb-1">Username</label>
                  <input type="text"
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                  value={username}
                  onChange={(e)=>setusername(e.target.value)}
                  required
    
                />

                </div>

                <div>
                     <label className="block text-sm mb-1">Password</label>
                     <input type="password" 
                     className="w-full p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                     value={password}
                     onChange={(e)=> setpassword(e.target.value)}

              required
               />

                </div>
                <button
            type="submit"
            disabled={loading}
            className={`w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors 
              ${loading ?"bg-blue-400 cursor-not-allowed":"bg-blue-600 hover:bg-blue-700"}`}
            >
            Login
          </button>
          <button
          onClick={()=>navigate('/signup')}
            className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-500 transition-colors "
              
            >
            Signup
          </button>
                
            </form>
             </motion.div>
        </div>
    )
}