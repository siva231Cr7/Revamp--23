import Headersection from "../components/Header";
import {Outlet} from "react-router-dom";
import Footer from "../components/Footer";

const Applayout = ()=>{
    return (
      <div>
        <Headersection /> 
          <Outlet />
         <Footer />
      </div>
    )
  };
  export default Applayout;