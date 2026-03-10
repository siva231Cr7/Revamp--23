import React from "react";
import {car1} from "../assest/Homepageimage/Homepageimage";

const LocalImage=()=>{

    return (
        <div> 
         <div className="flex gap-3">
          <img src={car1} alt="" />
          <img src={car1} alt="" />
          <img src={car1} alt="" />
          
        </div>     
        </div>
    )
}

export default LocalImage;