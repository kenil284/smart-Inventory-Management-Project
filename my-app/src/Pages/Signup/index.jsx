import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import { CgLogIn } from "react-icons/cg";
import { FaRegUser } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';

import { useContext } from 'react';
import { Mycontext } from '../../App';
import { Package } from 'lucide-react';


const Signup = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setisLoading] = useState(false)


  const [loading, setLoading] = useState(false);


  const [formFields, setformFields] = useState({
    name: "",
    email: "",
    password: "",
    secretCode: ""
  })

  const history = useNavigate();
  const context = useContext(Mycontext);

  const onchangeInput = (event) => {
    const { name, value } = event.target;


    setformFields(() => {
      return {
        ...formFields,
        [name]: value
      }
    })


  }

  
  const handleSubmit = async (event) => {
  event.preventDefault();

  if (formFields.name === "") {
    context.openalert("Error", "Please Add Full Name");
    return;
  }

  if (formFields.email === "") {
    context.openalert("Error", "Please Add Email");
    return;
  }

  if (formFields.password === "") {
    context.openalert("Error", "Please Add Password");
    return;
  }

  if (formFields.secretCode === "") {
    context.openalert("Error", "Please Add Secret Code");
    return;
  }

  try {
    setisLoading(true);

    const res = await fetch(`${process.env.REACT_APP_API_URL}/admin/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formFields)
    });

    const data = await res.json();

    setisLoading(false);

    if (data.success) {
      context.openalert("Success", data.message);

      setformFields({
        name: "",
        email: "",
        password: "",
        secretCode: ""
      });

      history("/login"); // redirect to login
    } else {
      context.openalert("Error", data.message);
    }

  } catch (error) {
    setisLoading(false);
    context.openalert("Error", "Something went wrong");
  }
};
  return (






    <div>
      <section className=' '>
        <img src="patern.webp" alt="" className='fixed top-0 left-0 w-full  opacity-5' />
        <header className=" w-full fixed top-0 left-0 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-xl">
              <Package className="h-6 w-6 text-green-600" />
            </div>

            <div>
              <h1 className="text-xl font-bold">SmartStock</h1>
              <p className="text-xs text-gray-500">
                Inventory Management
              </p>
            </div>
          </div>
          <div className="rightlogin hidden md:flex items-center">
            <NavLink to="/login" activeclassName="active">
              <Button className='!rounded-full !text-black flex gap-1 !px-5  '><CgLogIn className='text-[18px]' />Login</Button>
            </NavLink>
            <NavLink to="/signup" activeclassName="active">
              <Button className='!rounded-full !text-black flex gap-1 !px-5  '><FaRegUser className='text-[15px]' />Sign up</Button>
            </NavLink>
          </div>
        </header>



        <div className="card relative w-full md:w-[600px] z-50 mx-auto mt-24 md:mt-10  ">
          <h1 className='text-center font-bold text-[22px] md:text-[35px] '>Welcome!
          </h1>



          <div className="flex items-center justify-center gap-3 mt-8">
            <span className='w-[60px] md:w-[150px] h-[1px] bg-[rgba(0,0,0,0.2)]' ></span>
            <span className='text-black text-[12px] md:text-[14px] font-[500]'>Sign up With Your Email</span>
            <span className='w-[60px] md:w-[150px] h-[1px] bg-[rgba(0,0,0,0.2)]' ></span>
          </div>
          <form action="" className='md:px-5 py-2 mt-2' onSubmit={handleSubmit}>
            <div className=' w-full'>
              <h4 className='text-[15px] font-[500] mb-1 text-left'>Full Name</h4>
              <input type="text"
                name='name'
                onChange={onchangeInput}
                value={formFields.name}
                disabled={isLoading === true ? true : false}
                id=""
                className='w-full focus:border-[rgba(0,0,0,0.8)] border-2 border-[rgba(0,0,0,0.2)] px-3 py-1 h-[50px] rounded-md focus:outline-none' />
            </div>

            <div className='my-4 w-full'>
              <h4 className='text-[15px] font-[500] mb-1 text-left'>Email</h4>
              <input type="email"
                name='email'
                onChange={onchangeInput}
                value={formFields.email}
                disabled={isLoading === true ? true : false}
                id=""
                className='w-full focus:border-[rgba(0,0,0,0.8)] border-2 border-[rgba(0,0,0,0.2)] px-3 py-1 h-[50px] rounded-md focus:outline-none' />
            </div>

            <div className='my-4 relative'>
              <h4 className='text-[15px] font-[500] mb-1 text-left'>Password</h4>
              <input type={showPassword === true ? 'text' : 'password'}
                name="password"
                onChange={onchangeInput}
                value={formFields.password}
                disabled={isLoading === true ? true : false} id=""
                className='w-full focus:border-[rgba(0,0,0,0.8)] border-2 border-[rgba(0,0,0,0.2)] px-3 py-1 pr-10 h-[50px] rounded-md focus:outline-none ' />

              <div className='my-4 w-full'>
                <h4 className='text-[15px] font-[500] mb-1 text-left'>Secret Code</h4>
                <input
                  type="text"
                  name="secretCode"
                  onChange={onchangeInput}
                  value={formFields.secretCode}
                  disabled={isLoading}
                  className='w-full border-2 px-3 py-1 h-[50px] rounded-md'
                />
              </div>

              <Button className='!absolute top-8 right-[5px] !text-[rgba(0,0,0,0.7)] !h-[40px] !w-[40px] !min-w-[40px]  !rounded-full' onClick={() => setShowPassword(!showPassword)}
              >{showPassword == false ? <FaRegEye className='text-[rgba(0,0,0,0.7)] text-[17px]' /> : <FaRegEyeSlash className='text-[rgba(0,0,0,0.7)] text-[17px]' />}</Button>

            </div>





            <span className='flex justify-between items-center mt-4 text-[14px] text-gray-800'>Already have an account? <Link to={"/login"} className='text-primary font-bold text-[15px]'>Sign In</Link> </span>

            <Button type='submit' className='btn-blue btn-lg !w-full !rounded-md !mt-5 !font-[500]'  >
              {
                isLoading === true ? <CircularProgress color="inherit" /> : 'Sign Up'
              }</Button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Signup
