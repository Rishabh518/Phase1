
import {BrowserRouter as Router,Route,Routes } from "react-router-dom"
import Layout from "./Components/Layout"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import Protected from "./Components/Protected"
import Uploader from "./Components/Uploader"
import Dashboard from "./Components/Dashboard"
import Logout from "./Components/Logout"


function App() {


  return (
    <>

    <Router>
      <Routes>
        <Route path="/" 
        element={
        <Protected> 
          <Layout> 
             <Dashboard/>
             </Layout>
        
          </Protected> 
        } />
        <Route path="/uploadfile" element={
          <Protected>
           <Layout>
            <Uploader/>
            </Layout> 
            </Protected> } />
        <Route path="/Home" element={
          <Protected>
            <Layout>
              <Dashboard/>
            </Layout>
            
            </Protected> 
          } />
        <Route path="/logout" element={
          <Protected>
            <Logout/>
          </Protected>
        }/>
        
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>}/>

        
      </Routes>
    </Router>
 
    </>
  )
}

export default App
