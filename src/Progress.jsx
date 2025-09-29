import React, { useState } from 'react'

function Progress(){

      const[progress,setProgress] = useState(0);

      const handleClick = ()=>{
        if(progress < 100){
          setProgress(progress + 20);
        }
      }

      const handleClickReset = ()=>{
        setProgress(0)
      }

      const getcolor = ()=> {
        if(progress < 40){
          return "#ff0000";
        }
        else if(progress < 60){
          return "#ffa500";
        }
        else if (progress < 80){
          return "#1b2acdff";
        }
          
      }
  return (
     <div className="container">
        <div className="progress-bar">
            <div style={{width : `${progress}%`, backgroundColor : getcolor()}} className="progress-bar-fill">

            </div>
        </div>
        <div className="progress-label">{progress}%</div>

     <div className="btn">
        <button onClick={handleClick} className='progress-btn'>Progress</button>
        
        <button onClick={handleClickReset} className='reset-btn' >Reset</button>
     </div>
     </div>
  )
}

export default Progress
