import React,{useState,useEffect} from "react";


const useProductbyId= (productId)=>{
 
 const [productDetailData,setProductDetailData]=useState([]);
 const [isloading,setIsloading]=useState(false);

 const productDetail = async ()=>{
    try{
        setIsloading(true);
        const res =await fetch (`https://dummyjson.com/products/${productId}`);
        const data = await res.json();
        setProductDetailData(data);
        setIsloading(false);
    } catch (error) {
      console.log("internal sever error");
     setIsloading(false);
   }
 };
 
 useEffect(()=>{
   productDetail(); 
 },[productId]); 


    return {productDetailData,isloading};
};

export default useProductbyId; 