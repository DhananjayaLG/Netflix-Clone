import { useContext, useState } from "react";
import Button from "./Button";

const PageNav =({numOfPages,clickedBtn,setClickedBtn}) =>{
    console.log(numOfPages)
    let numbers=[];
    if(clickedBtn>=3){
      numbers.push(clickedBtn-2)
      numbers.push(clickedBtn-1)
    }
    else if(clickedBtn==2) numbers.push(clickedBtn-1)
    
    for(let i=clickedBtn; i<clickedBtn+6;i++){
      if(i<=numOfPages){
        numbers.push(i)
      }
      
    }
    return(
      <div className="bg-gray-900 h-16 flex items-center justify-center space-x-5 z-30">
        {numbers.map((number,index)=>{
            return <Button key={index} number={number}  clickedBtn={clickedBtn} setClickedBtn={setClickedBtn}  />
        }
            
        )}
        
      </div>  
    )
}

export default PageNav;