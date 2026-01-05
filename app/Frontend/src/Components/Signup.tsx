import { confirmSignUp, getCurrentUser, signUp } from 'aws-amplify/auth'
import {motion} from 'framer-motion'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Signup(){
    const navigate = useNavigate()
    useEffect(()=>{
        async function checkuser() {

            const res = await getCurrentUser();
          if(res){
            navigate('/')
          }
          
        }
        checkuser()
    
      },[])

    const [username,setusername] = useState("")
    const [email ,setemail] = useState("")
    const [name,setname] = useState("")
    const [age,setage] = useState("")
    const [password,setpassword] = useState("")
    const [err,seterr] = useState("")
    const[loading,setloading] = useState(false)
    const [step,setstep] = useState("signup")
    const[code,setcode]=useState("")


    async function handlessignup(e:React.FormEvent) {
        e.preventDefault()
        try {
            setloading(true)
            const res = await signUp({
            username:username,
            password:password,
            options:{
                userAttributes:{
                    email:email,
                    "custom:age":age,
                    given_name:name
                }
            }
        })
        
        setstep("verify")
        console.log(res)

            
        } catch (error) {
            seterr("signup failed")
            console.log("signup failed",error)
            setloading(false)
            
        }
        finally{
            setloading(false)
        }
        
        
    }

    async function verifyemail(e:React.FormEvent) {
        e.preventDefault()
        try {
            await confirmSignUp({
                username,
                confirmationCode:code
            })
            setstep("signup")
            navigate("/login")
            
        } catch (error) {
                console.error(error);
                seterr("Verification failed. Check your code.");
            
        }
    }


    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        {step==="signup" &&(
            <>
            <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
        {err && <p className="text-red-500 text-sm text-center mb-4">{err}</p>}

        <form onSubmit={handlessignup}  className="space-y-4">
            <div>
                <label className="block text-sm mb-1">Username</label>
                <input type="text" 
                className="w-full p-2 border rounded-lg"
                value={username}
                onChange={(e)=>setusername(e.target.value)}
                required
                 />
            </div>
            <div>
                 <label className="block text-sm mb-1">Email</label>
                 <input type="email" 
                 className="w-full p-2 border rounded-lg"
                  value={email}
                  onChange={(e)=>setemail(e.target.value)}
                     required
                 />
            </div>
            <div>
                 <label className="block text-sm mb-1">Name</label>
                <input type="text"
                 value={name}
                 onChange={(e)=>setname(e.target.value)}
                 className="w-full p-2 border rounded-lg"
                 required
                 />
                    
            </div>
            <div>
                 <label className="block text-sm mb-1">Age</label>
                <input type="number"
                 value={age}
                 onChange={(e)=>setage(e.target.value)}
                  className="w-full p-2 border rounded-lg"
                  required
                  />
               
            </div>

            <div>
                 <label className="block text-sm mb-1">Password</label>
                <input type="password" 
                className="w-full p-2 border rounded-lg"
                onChange={(e)=>setpassword(e.target.value)}
                 value={password}
                    required
                />
            </div>
            <button
                type="submit"
                className={`w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors 
              ${loading ?"bg-blue-400 cursor-not-allowed":"bg-blue-600 hover:bg-blue-700"}`}
                disabled={loading}
            
              >
                Sign Up
              </button>
        </form>
        </>
        ) }

        {step === "verify" && (
            <>
            <h2 className="text-2xl font-bold text-center mb-6">Verify Email</h2>

            {err && <p className="text-red-500 text-sm text-center mb-4">{err}</p>}

            <form onSubmit={verifyemail} className="space-y-4">
              <input
                className="border p-2 w-full rounded"
                placeholder="Enter verification code"
                value={code}
                onChange={(e) => setcode(e.target.value)}
              />

              <button
                type="submit"
                className="bg-green-600 text-white w-full py-2 rounded"
              >
                Verify
              </button>
            </form>
            
            </>
        )}

        </motion.div>
    </div>
    )
} 