import { useState } from "react";
import "./App.css";
import "./index.css";

export default function App() {
  const [Progress, setProgress] = useState(0);

  const decrease = () => {
    if(Progress >0){
      setProgress(Progress -10)
    }else{
      setProgress(0)
    }
  };
  const Increaseprogress = () => {
    if (Progress < 100) {
      setProgress(Progress + 10);
    } else {
      setProgress(0);
    }
  };
  let color;
  if (Progress <= 10) {
    color = "red";
  } else if (Progress < 50 || Progress < 80) {
    color = "orange";
  } else {
    color = "green";
  }
  return (
    <div
      style={{
        width: "80%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <p>Progress Bar 👌</p>
      <div
        style={{
          width: "80%",
          height: "3rem",
          backgroundColor: "gray",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          overflow: "hidden",
          borderRadius: "1rem",
          WebkitJustifyContent: "flex-start",
        }}
      >
        <div
          style={{ width: `${Progress}%`, background: color, height: "3rem",transition:'all 0.7s' }}
        ></div>
      </div>

      <p>{Progress}%</p>

        <div style={{display:'flex', gap:'1rem'}}>
      <button onClick={Increaseprogress}
       style={{background:'blue',
       borderRadius:' 0.5rem',
       height:'2rem',
       width:'6rem',
       
       }}>increase</button>
      <button onClick={decrease}
      style={{background:'red',
        borderRadius:'0.5rem',
        width:'6rem'
      }}
      > degrease</button>
      </div>
    </div>
  );
}
