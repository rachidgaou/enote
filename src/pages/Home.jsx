

import { useNavigate } from "react-router-dom";
import "../css/home.css"
import  { useState } from "react"
function Home({ setIsLoggedIn }){

    const [user, setUser] = useState("")
    const [pass, setPass] = useState("")
      const navigate = useNavigate();

  const adduser = () => {
  if (user === "rachid" && pass === "1111") {
    setIsLoggedIn(true); 
    navigate("/dashboard");
  } else {
    alert("Wrong username or password");
  }
};

    return (
       <div className="container">
        <div className="img">
        <div className="subcontainer">

            <div className="field">

            <label>User Name</label>
        <input type="text" value={user} 
        onChange={(e)=> setUser(e.target.value)}/>
        </div>
        
        <div  className="field">
         <label>Password</label>
        <input type ="password" value={pass}
        onChange={(e)=>setPass(e.target.value)}/></div>
        <button onClick={adduser} className="enter"> Enter</button>
        </div>
       
        </div>

       </div>
    )
}
export default Home