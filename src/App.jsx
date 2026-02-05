
import Home from "./components/Home";
import { useState } from "react";
import GamePlay from "./components/GamePlay";



function App() {
  const[isGameStarted,setIsGameStarted]=useState(false);

  const toggleGamePlay=()=>{
    setIsGameStarted(true);
  } 
 

  return (
    <>
       {isGameStarted? <GamePlay/>:<Home toggle={toggleGamePlay}/>}
    </>
  )
}

export default App
