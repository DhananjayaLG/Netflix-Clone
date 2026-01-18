import { useContext, useState } from "react";

const Button = ({number,clickedBtn,setClickedBtn})=>{
    return(
        <div >
        <button onClick={() => setClickedBtn(number)} className={`${clickedBtn==number ? "bg-gray-600 scale-150" : "bg-gray-200" } border-2 border-b-black rounded-full scale-125 font-bold px-3 cursor-pointer hover:bg-gray-600 hover:scale-150 shadow-lg shadow-black transition-transform`}>{number}</button>   
        </div>
    )
}

export default Button;