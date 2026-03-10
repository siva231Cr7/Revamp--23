import react from "react";
import {useState} from "react";


const Reactnormalform=()=>{

const[Name,setName]=useState("");

const[Email,setEmail]=useState("");

console.log(`Name: ${Name},  Email: ${Email}`);

    return (
         <div className="py-2">
            <div className="flex flex-col gap-5 shadow-lg p-3 border rounded-lg">
          <h1 className="text-center text-3xl ">contact form</h1>
          <div className="flex flex-col gap-2">
            <lable htmlfor="name" >Name:</lable>
            <input type="text" name="Name" id="Name" className="px-2 py-2 pl-3 rounded-lg outline-none
            border "
            onChange={(e)=> setName(e.target.value)}
            
            />
          </div>
          <div className="flex flex-col gap-2" >
            <lable htmlfor="name" > Email: </lable>
            <input type="text" name="Email" id="Email"
            className="px-2 py-2 pl-3 rounded-lg outline-none border"
            onChange={(e)=> setEmail(e.target.value)}
            />
          </div>

          <button className="px-2 py-2 bg-green-500 rounded-lg"
             
          > sumbit </button>
        </div>
         </div>

       
    )
}
export default Reactnormalform;