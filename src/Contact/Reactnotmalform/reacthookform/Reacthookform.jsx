import react from "react";
import {useForm} from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from "zod";


const  Reacthookform= ()=>{

    const schema = z.object({
        name: z.string().min(1, { message: 'Required' }),
        email: z.email(),
      });

    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm({
        resolver: zodResolver(schema),
      });
    
    const onSubmit=(data)=>{
    console.log(data);
    };
    
    return (

        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 shadow-lg p-3 border rounded-lg">
          <h1 className="text-center text-3xl ">React hook contact form</h1>
          <div className="flex flex-col gap-2">
            <lable htmlfor="name" >Name:</lable>
            <input type="text" name="Name" id="Name" 
            className="px-2 py-2 pl-3 rounded-lg outline-none
            border "
            {...register("name")}
            />
             {errors.name?.message && <p>{errors.name?.message}</p>}
          </div>
          <div className="flex flex-col gap-2" >
            <lable htmlfor="name" > Email: </lable>
            <input type="text" name="email" id="email"
            className="px-2 py-2 pl-3 rounded-lg outline-none border"
            {...register("email")}
          />
           {errors.email?.message && <p>{errors.email?.message}</p>}
          </div>

          <button className="px-2 py-2 bg-green-500 rounded-lg"
             
          > sumbit </button>
        </form>
        </div>
    )
}
export default Reacthookform;