import React from 'react'
import styled from 'styled-components'


const Home = (props) => {
 
  return (
    <Container>
      <div className='img'>
   <img src="./images/dice2.png" alt="" />
   </div>
   <div className="content">
    <h1 >Dice Game</h1>
    <Button onClick={()=>{
      props.toggle();
    }}>Play Now</Button>
   </div>
    </Container>
  )
}

export default Home

const Container=styled.div`
align-items: center;
  max-width: 1180px ;
  display: flex;
  height: 100vh;
   margin: 0 auto;
   .img{
    img{
      height: 80vh;
      
    }
   }
.content{
h1{
  font-size: 96px;
  white-space: nowrap;
}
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


