import React from 'react'
import { useState } from 'react'
import TotalScore from './TotalScore'
import styled from 'styled-components'
import NumberSelector from './NumberSelector'
import RoleDice from './RoleDice'
import Rules  from './Rules'

const GamePlay = () => {

  const[selectedNumber,setSelectedNumber]=useState();
   const[currentDice,setCurrentDice]=useState(1);
   const[score,setScore]=useState(0);
const [error,setError]=useState("");
const[showRules,setShowRules]=useState(false);


   const generateRandomNumber=(min,max)=>{
    return Math.floor(Math.random()*(max-min)+min);
}
    
const roledice=()=>{
  if(!selectedNumber){
    setError("You have not selected any number")
    return;
  }
    const randomNo=generateRandomNumber(1,7)
    setCurrentDice(randomNo);
  


if(!selectedNumber){
  return;
}

    if (selectedNumber !== undefined && selectedNumber === randomNo) {  // Check if selectedNumber is not undefined
      setScore((prev) => prev + selectedNumber);}
    else{
      setScore((prev)=>prev-2);
    } 
  setSelectedNumber(undefined);

}



  return (
    <MainContainer>
      <div className='top-section'>
     <TotalScore score={score}/>
     <NumberSelector setError={setError} error={error} selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber}/>
    </div>
    <RoleDice currentDice={currentDice} roledice={roledice}/>
    <div className="btns">
      <BUtton onClick={()=>{setScore(0)}} className='btn1'>Reset Score</BUtton>
      <Button onClick={()=>{
        if(!showRules)
      {setShowRules(true);}
        else
        {
          setShowRules(false);

        }
      }}>{showRules?"Hide":"Show"} Rules</Button>
    </div>
    { showRules && <Rules/>}
    </MainContainer>
  )
}

export default GamePlay

const MainContainer=styled.main`
padding-top:70px;
  .top-section{
    display: flex ;
    justify-content: space-around;

    align-items: end;
  }
  .btns{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-top: 40px ;
  }
  
`
const Button=styled.button`
color: white;
padding: 10px 18px;
background: #000000;
border-radius: 5px;
min-width: 220px;
border: none;
font-size: 16px;
cursor: pointer;  
border:1px solid transparent;


transition: 0.4s background ease-in;
&:hover{
  background-color: white ;
  color: black;
  border:1px solid black;
  transition: 0.3s background ease-in;
  
}

  

`
const BUtton=styled.button`
  color:black;
padding: 10px 18px;
background: white;
border-radius: 5px;
min-width: 220px;

font-size: 16px;
cursor: pointer;  
border:1px solid black;


transition: 0.2s background ease-in;
&:hover{
  background-color:black ;
  color:white;
  border:1px solid ;
  transition: 0.2s background ease-in;
  
}

`
