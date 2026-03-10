import React,{useState,useEffect} from "react"; 


const useFetchProductData = ()=>{

  const [productData,setProductsData]= useState([]);
  const [isloading,setIsloading]= useState(false);
  
  const fetchData=async ()=>{
    try{
        setIsloading(true);
        const res =await  fetch ("https://dummyjson.com/products");
        const data =await res.json();
        setProductsData(data.products);
        setIsloading(false);

    } catch (error) {
        console.log("internal server error",error);
        setIsloading(false);
    }
  };

  useEffect (()=>{
    console.log("api called");
    fetchData();
  },[]);
  
  return  {productData,isloading};
};
export default useFetchProductData; 