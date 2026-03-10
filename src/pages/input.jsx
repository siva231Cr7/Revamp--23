import React,{useState} from "react";

const Input = ()=>{
   
 var [userdata,setUserdata]=useState({
   Name:"",
   Email:"",
});


var [data,setData] = useState([]);
console.log("data:", data);

    return (
      <section>
        <div className="flex flex-col gap-5 p-5">
        <label className="Name">Name:</label>
       <input type="text" name="Name" id="Name"
       placeholder="enter your name..." 
       className="px-2 py-2 rounded-lg border"
       onChange={(e)=>{
         setUserdata((prev)=>{
          return {...prev,Name:e.target.value};
         });

       }}
       
       
       />
        </div>
        <div className="flex flex-col gap-5 p-5">
        <label className="Email">Email:</label>
       <input type="text" name="Email" id="Email"
       placeholder="enter your Email..." 
       className="px-2 py-2 rounded-lg border"
       onChange={(e)=>{
        setUserdata((prev)=>{
         return {...prev, Email:e.target.value};
        });

       }}
       
       />
        </div>
        <div>
            <button className="px-2 py-2 rounded-lg bg-green-500 w-full "
            onClick={()=>{
            setData ((prev)=>{
                return [...prev,userdata];
            });

            }}
            
            > change </button>
        </div>
        <div>
          <p>{JSON.stringify(userdata)}</p>
        </div>
      <div className="grid grid-cols-4 gap-7">
        <div className="border rounded-lg gap-2 shadow-lg">
          {data.map((item,index)=>{
            return <div key={index}> 
                    <p> {item.Name} </p>
                    <p> {item.Email} </p>
               </div>
            
          })}
        </div>
      </div>
          
    

        </section>
 )
};
export default Input; 