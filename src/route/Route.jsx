import {createBrowserRouter} from "react-router-dom";
import Applayout from "../layout/Applayout";
import Home from "../pages/Homepage";
import Counter from "../pages/counter";
import Input from "../pages/input";
import ProductDetails  from "../pages/ProductDetail";
import Errorpage from "../pages/Errorpage"; 
import {Headersections,Headersection} from "../components/Header";
import Footer from "../components/Footer";
import {Productsection,Products} from "../pages/Productsdata";
import Contact from "../Contact/Reactnotmalform/Contact";
import LocalImage from "../components/LocalImage";
import ComponentA from "../props/ComponentA";


const Route= createBrowserRouter ([
    {
      path:"/",
      element:<Applayout/>,
    children: [
    {
      path:"/",
      element:<Home />,
  },
  {
  path:"/Counter",
  element:<Counter/>,
  },
  {
    path:"/propsdrilling",
    element:<ComponentA />,
    },
  {
    path:"/Input",
    element:<Input/>,
  },
  {
    path:"/productDetails/:productId",
    element:<ProductDetails/>,
  },
    {
      path:"/Contact",
      element:<Contact/>,
    },
    {
    path:"/Image",
    element:<LocalImage/>,
    },
 
   ],
    errorElement: <Errorpage/>,
   },  
  ]);

  export default Route;