import react,{useState} from "react";
import ComponentB from "../props/ComponentB";

const ComponentA = ()=>{
   const [Name,setName]=useState("muruga");
    
    return (
        <div> 
          <h1> componentA {Name} </h1> 
          <ComponentB  Name={Name} setName={setName}  />   
         </div>
    );

};
export default ComponentA;