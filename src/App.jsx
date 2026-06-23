import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";

import NavBar from "./pages/NavBar.jsx";
import Home from "./pages/Home.jsx"

import Notes from "./pages/Notes.jsx";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <> 

   {isLoggedIn && <NavBar />}

      <Routes>
        <Route
          path="/"
          element={<Home setIsLoggedIn={setIsLoggedIn} />}
        />
       
    
      <Route path = "/Notes"
       element = {isLoggedIn ? <Notes/>: <navigate to = "/"/>}/>
         </Routes>
    </>
  );
}

export default App;