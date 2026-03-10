
import React, {useState} from "react";

const Counter = ()=>{

  var [value,setValue]=useState(1);

  var [name,setName]=useState("ms dhoni");

  
   
  

  return (
    <div className="flex flex-col p-5 gap-5">
      <div className="flex flex-col gap-5">
       <h1 className="text-3xl text-blod"> Today topics </h1>
       <div className="flex flex-col gap-5">
        <p className="text-3xl text-blod"> {value} </p>
       <div className="flex gap-4 ">
        <button className="py-2 px-2 bg-red-600 rounded-lg border"
       onClick={()=>{
        setValue(value-1);

       }}
       
       >
       -</button>
        <button  className="py-2 px-2 bg-green-500 rounded-lg border"
        onClick={()=>{
         setValue(value+1);   
        }}
        >+</button>
       </div>


       </div>


      </div>
    

    <div className="flex flex-col gap-5 p-5">
        <div className="flex flex-col gap-5 ">
         <h1 className="text-bold text-3xl">contents list</h1>
         <div className="flex flex-col gap-5"> 
            <p> {name ? " ms dhoni" : "virat kholi" } </p>
          <div className="flex gap-5">
           <button className={`py-2 px-2 bg-blue-700 rounded-lg border text-white ${name ? "bg-red-500": "bg-green-500"}`}
           onClick={()=>{
           setName(!name);
           }}
           > post </button>    
         </div>  
         </div>
        </div>
    </div>



    </div>
  );
};

export default Counter;