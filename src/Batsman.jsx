import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0);
    const handleSingle=()=>{
        const updatedRuns = runs +1;
        setRuns(updatedRuns);
    }
    const handleSix=()=>{
        const updatedRuns = runs +6;
        setRuns(updatedRuns);
    }
    const handleFour=()=>{
        const updatedRuns = runs +4;
        setRuns(updatedRuns);
    }

    return(
        <div>
        <h3>Player: Bangla Bhai</h3>
        {
            runs>50&&<p>You socre is 50+ and this is{runs}</p>
        }
        <h1>Score:{runs}</h1>
        <button onClick={handleSingle}>single run</button>
        <button onClick={handleSix}>Six run</button>
        <button onClick={handleFour}>Four run</button>
        </div>
    )
}