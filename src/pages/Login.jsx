import React, { useState } from 'react'
import { assets } from '../assets/assets';

const Login = () => {

  const[currentState, setCurrentState] = useState('Sign Up');
  const[showPassword, setShowPassword] = useState(false);

  const onSubmitHandler = async(event) => {
      event.preventDefault();
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-6 text-gray-800'>

      <div className='inline-flex items-center gap-2 mb-2 mt-10'>

        <p className='prata-regular text-3xl '>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>

      </div>

      {currentState === 'Login' ? '' : <input type='text' className='w-full px-3 py-2 border border-gray-800 ' placeholder='Name' required/> }
      <input type='email' className='w-full px-3 py-2 border border-gray-800 ' placeholder='Email' required/>
      <div className='w-full relative'>

        <input
          type={showPassword ? 'text' : 'password'}
          className='w-full px-3 py-2 border border-gray-800'
          placeholder='Password'
          required
        />

        <span
          onClick={() => setShowPassword(!showPassword)}
          className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm text-gray-600'>
          <img
            src={showPassword ? assets.hide_icon : assets.show_icon}
            alt="toggle password"
            className='w-5 h-5'
          />
        </span>

      </div>

      <div className='w-full flex justify-between text-sm mt-[-8px]'>

        <p className='cursor-pointer'>Forgot Your Password ?</p>
        {
          currentState === 'Login' 
          ? <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p>
          : <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
        }

      </div>

      <button className='bg-black text-white font-light px-8 py-2 mt-4 cursor-pointer'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>

    </form>
)}

export default Login