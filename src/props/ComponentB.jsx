import react from "react";
import ComponentC from "../props/ComponentC";

const ComponentB = ({Name,setName})=>{
    return (
        <div>
            <h1>ComponentB {Name} </h1>
            <button onClick={()=> setName("Shivan") } >change</button>
            <ComponentC Name={Name} setName={setName}  />
        </div>
    );
};
export default ComponentB;