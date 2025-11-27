import { useState } from "react";
import "./App.css";
import "./index.css";

export default function App() {
  const [counter,Setcounter]=useState(0);
  
  const reset =()=>{
    Setcounter(0)
  }
  const Increment=()=>{
    Setcounter(counter+1);
  }
  let back;
  if(counter < 5){
    back='red';
  }else if(counter < 10){
    back='orange';
  }else{
    back='green';
  }

  return(
    <div style={{
      background:back,height:'100vh',
      width:'100vw',
      justifyContent:'center',
      alignItems:'center',
      flexDirection:'column',
      display:'flex',
  
      }}>

      <p style={{
        fontWeight:'bold',
        fontSize:'5rem',
        margin:'0'
      }}>{counter}</p>

      <div style={{
        display:'flex',
        gap:'0.5rem',
        justifyContent:'center',
        alignItems:'center'
      }}>
      <button onClick={Increment}>+</button>
      <button onClick={reset}>reset</button>
      </div>
    </div>
  )
}
