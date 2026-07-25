import { useState } from "react"

export default function Batsman(){
    const [runs,setruns]=useState(0);
    const [sixes,setsixes]=useState(0);
    const [foures,setfoures]=useState(0);

    const single=()=>{
        setruns(runs+1);
    }
     const double=()=>{
        setruns(runs+2);
    }
    const four=()=>{
        setruns(runs+4);
         setfoures(foures+1);
    }
    const six=()=>{
        setruns(runs+6);
        setsixes(sixes+1);
    }
    return (
        <div>
        <h3>player:Batsman bangla</h3>
        {
            runs>50 && <p>your score:50</p>
        }
        <h1>score:{runs}</h1>
         <h1 onClick={six}>total six:{sixes}</h1>
          <h1 onClick={four}>total four:{foures}</h1>
        <button onClick={single}>single</button>
        <button onClick={double}>double</button>
        <button onClick={four}>four</button>
        <button onClick={six}>six</button>
        
        </div>
    )
}