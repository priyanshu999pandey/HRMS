import React, { useState } from "react";{}
import { CiUser } from "react-icons/ci";
import { IoMdKey } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { GoEyeClosed } from "react-icons/go";
import { GoEye } from "react-icons/go";
import genc_logo from "../assets/Genicminds-logo.png"
import rounded_logo from "../assets/Genicmind_rounded3.png"



const Login = () => {

    
    const navigate = useNavigate()
    const [showPassword,setShowPassword] = useState(false);

    const [formData,setFormData] = useState({
        username:"",
        password:"",
    })

    const handleChange = (e)=>{
        const {name,value} =  e.target
        setFormData((prev)=>{
            return{
                ...prev,
                [name]:value
            }

        })
    }
    console.log(formData);

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log(formData);
        navigate("/")



    }

  return (
    <div className="w-full h-screen flex bg-[var(--color-primary-dark)] ">
      {/* left */}
      <div className="w-[80%] h-full  bg-white rounded-r-full  flex justify-center pt-5 ">
        <div className="max-w-sm md:max-w-md flex flex-col justify-center items-center">
          <div className=" min-w-lg h-40  shadow-xl shadow-gray-100  px-10 py-5 rounded-2xl">
            <img
              src={genc_logo}
              className=" w-full h-full object-contain"
              alt=""
            />
          </div>

          <div className="flex flex-col justify-center items-center">
            <div className="py-5">
              <p className="text-3xl font-semibold text-gray-500 ">Login</p>
            </div>

            {/* form */}

            <form className="w-full px-10">

              <div className="my-5 ">
                <label htmlFor="user" className="block text-gray-500">
                  <CiUser className="inline" /> Username
                </label>
                <input 
                type="text" 
                id="user"
                name="username"
                className="border border-gray-300 focus-within:outline-none rounded-xl px-4 py-2 my-1 w-full placeholder:text-sm"
                placeholder="username"
                 onChange={handleChange}
                 value={formData.username}
                 required
                 />
              </div>

              <div className="my-5 w-full ">
                <label htmlFor="pass" className="block text-gray-500">
                  <IoMdKey className="inline" /> Username
                </label>

               <div className="border border-gray-300  rounded-xl   flex justify-center items-center px-2">
                  <input 
                type={showPassword ? "text":"password"} 
                id="pass"
                name="password"
                className=" focus-within:outline-none  w-full   h- h-full px-2  py-2  placeholder:bg-white placeholder:text-sm"
                placeholder="password"
                 onChange={handleChange}
                 value={formData.password}
                 required
                
                 />

                 <div onClick={()=>setShowPassword(!showPassword)} className="text-gray-500" >
                     {
                        showPassword ? <GoEyeClosed className="w-5 h-5" /> : <GoEye className="w-5 h-5"></GoEye>
                     }
                 </div>
               </div>
                 
              </div>
              

              
                <button onClick={handleSubmit} className="text-white text-xl bg-[var(--color-primary-dark)] w-full px-4 py-2 rounded-full my-1">Login</button>

                <Link to={"/login"} className="">
                    <p className="text-[var(--color-primary-dark)] hover:underline text-center py-2">Forgot your password ?</p>
                </Link>
                <div className="text-sm text-gray-500 text-center mt-2">
                    <p>OrangeHRM OS 5.8</p>
                    <div>
                        © 2005 - 2026 OrangeHRM, Inc. All rights reserved.
                    </div>
                </div>
             


            </form>
          </div>
        </div>
      </div>

      {/* right */}
      <div className="w-[20%] h-full relative ">
        <div className="absolute top-60 -left-25 ">
          <div className=" rounded-full overflow-hidden bg-gray-100 w-fit  rounded-full">
            <img
              src={rounded_logo}
              alt=""
              className="w-50 h-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
